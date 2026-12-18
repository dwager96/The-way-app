// Build: assembles index.html from src/.
//   src/head.html     page head and styles
//   src/legal.js      Terms of Use and Privacy Policy text
//   src/base.js       core screens, content and logic (already compiled; edit text here directly)
//   src/beta.jsx      sign-in, cloud save, feedback, admin (JSX, compiled here)
// Every piece of on-screen text in beta.jsx is wrapped in __t() so admin Edit mode can change it,
// except inside components named Admin*, Proto*, Legal* or Loading*.
// Usage (needs @babel/core and @babel/preset-react):  node tools/build.js
const fs = require("fs");
const path = require("path");
const babel = require("@babel/core");
const t = babel.types;
const root = path.join(__dirname, "..");
const read = f => fs.readFileSync(path.join(root, f), "utf8");

const KNOWN = new Set(JSON.parse(read("src/known-base.json")));
const hasLetter = s => /[A-Za-z]/.test(s);

// React's own rule for turning raw JSX text into a string.
function cleanJSXText(value) {
  const lines = value.split(/\r\n|\n|\r/);
  let last = 0;
  lines.forEach((l, k) => { if (/[^ \t]/.test(l)) last = k; });
  let str = "";
  lines.forEach((line, k) => {
    let s = line.replace(/\t/g, " ");
    if (k !== 0) s = s.replace(/^[ ]+/, "");
    if (k !== lines.length - 1) s = s.replace(/[ ]+$/, "");
    if (s) { if (k !== last) s += " "; str += s; }
  });
  return str;
}
const skip = p => !!p.findParent(q => q.isFunctionDeclaration() && q.node.id && /^(Admin|Proto|Legal|Loading)/.test(q.node.id.name));
const isChild = p => p.parentPath.isJSXElement() || p.parentPath.isJSXFragment();
const wrap = e => t.callExpression(t.identifier("__t"), [e]);
const editable = () => ({
  visitor: {
    StringLiteral(p) { if (!skip(p) && hasLetter(p.node.value)) KNOWN.add(p.node.value); },
    JSXText(p) {
      if (!isChild(p) || skip(p)) return;
      const s = cleanJSXText(p.node.value);
      if (!/\S/.test(s)) return;
      KNOWN.add(s);
      p.replaceWith(t.jsxExpressionContainer(wrap(t.stringLiteral(s))));
      p.skip();
    },
    JSXExpressionContainer(p) {
      if (!isChild(p) || skip(p)) return;
      const e = p.node.expression;
      if (t.isJSXEmptyExpression(e)) return;
      if (t.isCallExpression(e) && t.isIdentifier(e.callee, { name: "__t" })) return;
      p.node.expression = wrap(e);
    },
  },
});

const src = read("src/beta.jsx");
const pass1 = babel.transformSync(src, { babelrc: false, configFile: false, parserOpts: { plugins: ["jsx"] }, plugins: [editable] }).code;
const beta = babel.transformSync(pass1, { babelrc: false, configFile: false, presets: [[require.resolve("@babel/preset-react"), { runtime: "classic" }]] }).code;

const appJs = [read("src/base.js"), read("src/legal.js"), beta].join("\n\n").replace(/<\/script/gi, "<\\/script");
const known = JSON.stringify([...KNOWN]).replace(/</g, "\\u003c");
const html = read("src/head.html") + `
<script src="firebase-config.js"></script>
<script src="user-cloud.js"></script>
<script src="passages.js"></script>
<script>window.__KNOWN = new Set(${known});</script>
<script>
${appJs}
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(root, "index.html"), html);
console.log(`index.html: ${Math.round(html.length / 1024)} KB, ${KNOWN.size} editable strings`);
