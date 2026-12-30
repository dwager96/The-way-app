/* The Way: core app (screens, content, logic).
   Compiled from the prototype's JSX; every on-screen string passes through __t() so Edit mode can change it.
   Edit text here directly when baking in edits. New UI goes in src/beta.jsx. */
const {
  useState,
  useCallback
} = React;

/* ─────────── CONTENT ─────────── */
/* Money teachings carry over from the Financial Health pilot. Explore teachings come from
   TheWay_Teachings_Library-2: summaries adapted, habit suggestions from the Habit Suggestion column
   where one exists. s[2] === true marks a suggestion addressed to God (shown later for seekers). */

const PATHS = {
  financial: {
    label: "Financial health",
    short: "Money",
    title: "What Jesus taught about money",
    lede: "Read the summaries and open the one that speaks to you. You can always come back and read another."
  },
  relationships: {
    label: "Relationships",
    short: "Relationships",
    title: "What Jesus taught about the people in your life",
    lede: "Forgiving, repairing, and dealing with people who are hard to love. Open the one that speaks to where you are."
  },
  anxiety: {
    label: "Anxiety",
    short: "Anxiety",
    title: "What Jesus said to anxious, overwhelmed people",
    lede: "Four short teachings for days when life feels like too much. Open whichever one you need today."
  },
  purpose: {
    label: "Purpose & meaning",
    short: "Purpose",
    title: "What Jesus said about living a life with purpose",
    lede: "Jesus shares that you are uniquely made and personally loved. You have gifts even if you haven't discovered them."
  },
  explore: {
    label: "Who Jesus is",
    short: "Who Jesus is",
    title: "Start with what he actually said",
    lede: "Here are six short teachings that show what Jesus was like and what he offers. Open whichever one catches you."
  }
};
const TOPIC_ORDER = ["financial", "relationships", "anxiety", "purpose", "explore"];
const TEACHINGS = [{
  id: "worry",
  path: "financial",
  name: "Do Not Worry — Seek the Kingdom First",
  speaks: "Money worry",
  passage: "Matthew 6:25–34",
  keyRef: "Matthew 6:33",
  key: [33],
  where: "From the Sermon on the Mount, spoken on a hillside in Galilee to a crowd of ordinary working people.",
  card: "Your Father knows what you need. Jesus points to the birds and the wildflowers and asks what worry has ever added to a single day.",
  meaning: "Jesus isn't dismissing real bills or real shortfalls. He is speaking to the low hum of worry that follows us even on days when we have enough. His invitation is to put first things first, trust God with tomorrow, and meet today's needs today.",
  suggest: [["check my bank balance", "take one slow breath and say, “I have what I need for today.”"], ["open a bill", "say “Today has enough of its own” and deal with just this one"], ["lie awake worrying about money", "name one need that is already met today and hand tomorrow to God", true]]
}, {
  id: "treasure",
  path: "financial",
  name: "Don't Store Up Earthly Treasure",
  speaks: "Priorities",
  passage: "Matthew 6:19–24",
  keyRef: "Matthew 6:21",
  key: [21],
  where: "From the Sermon on the Mount, a few sentences before the teaching on worry.",
  card: "What you invest in shapes what you care about. Jesus asks where your heart is really being stored.",
  meaning: "This isn't a ban on saving or planning. Jesus is naming where we look for security. Accounts rise and fall, and things wear out. Generosity, relationships, and a life that reflects God's goodness don't. Wherever you put your treasure, your heart follows.",
  suggest: [["get paid", "write down one thing I'm investing in that isn't money"], ["add something to my online cart", "ask “Where is my heart in this?” before I check out"], ["review my budget", "set aside one amount for something that will outlast me"]]
}, {
  id: "masters",
  path: "financial",
  name: "You Cannot Serve Both God and Money",
  speaks: "Who's in charge",
  passage: "Luke 16:10–13",
  keyRef: "Luke 16:13",
  key: [13],
  where: "Said to his disciples after a story about a manager, with money-loving religious leaders listening in.",
  card: "Money makes a good tool and a demanding master. Jesus says it can't share your loyalty with God.",
  meaning: "Money will gladly take the place of whatever we trust most. Jesus says plainly that it can't share that place with God. The verses around it add something hopeful: faithfulness with small amounts matters. How you handle a little is practice for how you handle much.",
  suggest: [["make a spending decision over $50", "pause and ask, “Who is in charge of this choice?”"], ["make a small purchase", "handle it with the same care I'd give a big one"], ["feel the urge to check my accounts again", "close the app and pray one sentence of trust", true]]
}, {
  id: "greed",
  path: "financial",
  name: "Beware of Greed",
  speaks: "Wanting more",
  passage: "Luke 12:13–21",
  keyRef: "Luke 12:15",
  key: [15],
  where: "A stranger in the crowd interrupted Jesus, asking him to settle a family inheritance fight.",
  card: "Your life isn't measured by what you own. A story about bigger barns, and a question about what really lasts.",
  meaning: "A man asks Jesus to settle an inheritance dispute. Jesus answers with a story about a farmer planning bigger barns for a future he won't live to see. The warning isn't against having enough. It's against letting more become the goal, and missing what it means to be rich toward God.",
  suggest: [["see what someone else has", "name three things I already have and say thank you"], ["think “I'll be content when…”", "finish the sentence with something I can enjoy today"], ["unbox something new", "give away one thing I no longer need"]]
}, {
  id: "give",
  path: "financial",
  name: "Give Generously",
  speaks: "Feeling squeezed",
  passage: "Luke 6:32–38",
  keyRef: "Luke 6:38",
  key: [38],
  where: "Spoken on level ground to a large crowd of followers and people who had come to be healed.",
  card: "When money feels tight, give something, even something small. Jesus describes a generosity that comes back overflowing.",
  meaning: "This sounds backwards when money is tight. Giving loosens money's grip on us and moves us from scarcity toward trust. Jesus describes God as kind even to the ungrateful, and invites us to be generous the same way, without keeping score. It isn't a formula for getting rich, and this app will never ask you to give to it.",
  suggest: [["feel that money is tight", "give one small thing today: a few dollars, a meal, or my time"], ["someone asks me for help", "say yes to one small thing without expecting anything back"], ["get paid", "set aside a small, pre-decided amount to give before I spend anything"]]
}, {
  id: "widow",
  path: "financial",
  name: "The Widow's Two Coins",
  speaks: "Having little",
  passage: "Luke 21:1–4",
  keyRef: "Luke 21:3–4",
  key: [3, 4],
  where: "Jesus was sitting in the temple in Jerusalem, days before his death, watching people give.",
  card: "Jesus noticed the smallest gift in the room and called it the largest. God measures a gift by what it costs you.",
  meaning: "Wealthy people made large, visible donations. A poor widow put in two small coins. Jesus said she gave the most, because she gave from what she needed rather than from what was left over. If you have very little right now, your small offering is not small to God.",
  suggest: [["feel I have too little to give", "offer one small thing anyway: a meal, an hour, or a kind note"], ["compare my giving to someone else's", "remember that the amount isn't the measure"], ["give to a cause I care about", "pause and thank God for what I have", true]]
}, {
  id: "least",
  path: "financial",
  name: "Use Resources to Help Others",
  speaks: "Purpose",
  passage: "Matthew 25:31–40",
  keyRef: "Matthew 25:40",
  key: [40],
  where: "One of the last things Jesus taught before his arrest.",
  card: "Every meal shared and every need met is done for Jesus himself. Ordinary kindness carries eternal weight.",
  meaning: "In this scene, people are surprised to learn that feeding the hungry, welcoming strangers, and visiting the sick were things they did for Jesus. Your money and time become something more when they meet someone else's need. The chance to do it is usually close by and ordinary.",
  suggest: [["walk past someone in need", "do one small thing: buy a meal, a coffee, or offer a kind word"], ["plan my week", "choose one person to help with my time or money"], ["sit down to lunch", "think of one person who might be hungry or alone and reach out"]]
}, {
  id: "rest",
  path: "explore",
  name: "Come to Me, All Who Are Weary",
  speaks: "Worn out",
  passage: "Matthew 11:28–30",
  keyRef: "Matthew 11:28",
  key: [28],
  draft: true,
  where: "Spoken to crowds in Galilee, just after Jesus thanked God that ordinary people grasped what the experts missed.",
  card: "An invitation to tired people. Jesus offers rest and help carrying your burdens.",
  meaning: "Jesus is talking to people worn down by life and by religion's rules. A yoke was a wooden frame that let two animals share one load. His offer isn't more to carry. It is to walk alongside him and learn a lighter way of carrying what you already have.",
  suggest: [["sit down at the end of a long day", "name the heaviest thing I'm carrying, out loud"], ["feel I have to hold everything together", "take one slow breath and say, “This doesn't all rest on me.”"], ["get into bed", "say, “I'm tired. If you're offering rest, I'll take it.”", true]]
}, {
  id: "child",
  path: "explore",
  name: "Come as a Child",
  speaks: "Open mind",
  passage: "Matthew 18:1–5",
  keyRef: "Matthew 18:3",
  key: [3],
  where: "His closest followers had been arguing about which of them ranked highest.",
  card: "Asked who is greatest, Jesus refers to a child. Enter with wonder and an open mind.",
  meaning: "The disciples ask about rank. Jesus points to a child. Perhaps he means being open, trusting, curious, and willing to learn. Children find things out by exploring, asking, and seeing what happens. That is all this asks of you to begin.",
  suggest: [["see a child absorbed in something", "tell myself, “I can come to this with that kind of openness.”"], ["catch myself sure I already know the answer", "ask one honest question instead"], ["feel doubtful about any of this", "say, “God, I want to be more open. Help me see past what I think I already know.”", true]]
}, {
  id: "prodigal",
  path: "explore",
  name: "The Father Who Runs to Meet You",
  speaks: "Coming back",
  passage: "Luke 15:11–32",
  keyRef: "Luke 15:20",
  key: [20],
  where: "Told to religious leaders who were complaining that Jesus welcomed people with bad reputations and ate with them.",
  card: "A son wastes his family fortune and heads home expecting the worst. His father sees him coming and runs to embrace him.",
  meaning: "A son takes his inheritance, wastes it, and comes home hoping to be taken on as a servant. His father runs to him before he can finish his apology. Jesus told this story to show what God is like toward people who come back, whatever they've done. The older brother's anger is in the story too, for anyone who thinks a welcome should be earned.",
  suggest: [["replay an old mistake", "picture the father running, and let the replay stop there"], ["feel shame or unworthiness", "say to myself, “God loves me, and will always welcome me.”", true], ["take a quiet minute", "imagine a party being thrown for my return", true]]
}, {
  id: "loved",
  path: "explore",
  name: "God Loves You — You Cannot Earn It",
  speaks: "Self-worth",
  passage: "Matthew 10:29–31",
  keyRef: "Matthew 10:30–31",
  key: [30, 31],
  where: "Said to his twelve disciples as he sent them out, after warning them it would be hard.",
  card: "Sparrows sold for pennies, and not one goes unnoticed. Jesus says you are known down to the hairs on your head.",
  meaning: "Sparrows were about the cheapest thing sold in the market. Jesus says not one of them goes unnoticed, and that you are known in complete detail. His claim is that your worth isn't earned by what you've done or lost by what you haven't.",
  suggest: [["compare myself to someone else", "say, “My worth isn't on the scoreboard.”"], ["look in the mirror in the morning", "remember: known, down to the hairs on my head"], ["criticize myself", "stop and say, “Even though I'm struggling right now, I can trust that God loves and values me.”", true]]
}, {
  id: "kingdom",
  path: "explore",
  name: "The Kingdom of Heaven Is Here — and Worth Everything",
  speaks: "What it's all for",
  passage: "Matthew 13:44–46",
  keyRef: "Matthew 13:44",
  key: [44],
  where: "From a day of teaching in stories beside the Sea of Galilee.",
  card: "Two tiny stories about people who stumble on something so good that trading everything for it feels like joy.",
  meaning: "Jesus talked about the “kingdom of heaven” more than almost anything else, and he described it as something you can find here, not only after you die. In these two stories, people find something so good that giving up everything else for it feels like joy rather than sacrifice.",
  suggest: [["am brushing my teeth", "look for one piece of evidence of good around me, then say “let's go!”"], ["notice something beautiful", "pause and call it what it might be: a glimpse"], ["sit up in bed in the morning", "ask God to help me see the Kingdom of Heaven in some way today", true]]
}, {
  id: "ask",
  path: "explore",
  name: "Ask, Seek, Knock",
  speaks: "Honest questions",
  draft: true,
  passage: "Matthew 7:7–11",
  keyRef: "Matthew 7:7",
  key: [7],
  where: "From the Sermon on the Mount, near its end.",
  card: "Keep asking, keep looking, keep knocking. Jesus compares God to a parent willing to answer.",
  meaning: "Jesus invites persistence. He compares God to a parent who gives good things to a child who asks. This isn't a promise that you get whatever you want. It is an invitation to bring honest questions and real needs rather than polished ones.",
  suggest: [["have a question about God I can't answer", "write it down instead of dismissing it"], ["finish reading a teaching", "ask, “If this were true, what would change for me?”"], ["feel a need I can't meet on my own", "say it out loud, as if someone is listening", true]]
}, /* ── Relationships ── Library-2 tags (Relationship Struggles) plus Be Reconciled and Don't Judge from the core teachings table. */
{
  id: "forgive",
  path: "relationships",
  name: "Forgive Others — God Forgives as We Forgive",
  speaks: "Holding a grudge",
  passage: "Matthew 18:21–35",
  keyRef: "Matthew 18:22",
  key: [22],
  where: "Peter asked Jesus how many times he had to forgive someone. Jesus answered, then told a story about a servant whose enormous debt was cancelled.",
  card: "Peter offered to forgive seven times. Jesus said seventy-seven, then told a story about a man forgiven a fortune who wouldn't forgive a small debt.",
  meaning: "Forgiveness here isn't pretending the harm didn't happen. It isn't the same as trusting someone again, and it never means staying somewhere you're being hurt. Jesus treats it as something you keep choosing, as often as you need to. The story says why: we have been forgiven far more than we'll ever be asked to forgive. It ends with a hard warning about refusing, and he means it.",
  suggest: [["realize someone has made me angry", "say to myself, “I want to be forgiven for my missteps, so I'll forgive theirs. They have no hold over me.”"], ["notice I'm replaying an old hurt", "say quietly, “I release this. It no longer gets to shape my day.”"], ["think of the person who hurt me", "say, “God, I can't forgive this on my own yet. Help me start.”", true]]
}, {
  id: "reconcile",
  path: "relationships",
  name: "Be Reconciled — Go First",
  speaks: "A rift to repair",
  passage: "Matthew 5:21–26",
  keyRef: "Matthew 5:23–24",
  key: [23, 24],
  where: "From the Sermon on the Mount, right after Jesus says anger at someone is far more serious than people think.",
  card: "Jesus says a broken relationship is worth interrupting even worship for. Don't wait for the other person to move first.",
  meaning: "Jesus put repairing a relationship ahead of religious duty: if you remember someone has something against you, leave your offering and go make it right first. Don't wait for the other person, or for it to feel comfortable. Going first doesn't mean taking all the blame. It means owning your part.",
  suggest: [["have a tense moment with someone I care about", "wait 20 minutes before responding, then ask, “What part of this is mine?”"], ["have a good moment with someone I've clashed with", "name it, to myself or to them, instead of letting it pass"], ["sit down at the end of the day", "pray for one relationship that needs repair, and ask what my first step could be", true]]
}, {
  id: "feet",
  path: "relationships",
  name: "Love One Another — Wash Each Other's Feet",
  speaks: "Serving, not scoring",
  passage: "John 13:12–17",
  keyRef: "John 13:14–15",
  key: [14, 15],
  where: "At his last meal with his friends, the night before he died, Jesus washed their feet: a servant's job.",
  card: "The night before he died, Jesus knelt and washed his friends' dirty feet, then told them to do the same for each other.",
  meaning: "Washing feet was the lowest job in the house. Jesus did it for all of them, including the friend he knew would betray him. Then he said: do this for each other. Loving people who don't deserve it is hard, and Jesus seemed to know we would need help to do it.",
  suggest: [["get frustrated with someone", "say to myself, “Jesus loves them, and tells me not to judge them.”"], ["join a meeting", "look around and say to myself, “Jesus loves everyone in this room.”"], ["notice a small job nobody wants", "do it quietly, without mentioning it"]]
}, {
  id: "cheek",
  path: "relationships",
  name: "Turn the Other Cheek — Meet Cruelty with Kindness",
  speaks: "Someone you can't stand",
  passage: "Matthew 5:38–48",
  keyRef: "Matthew 5:39",
  key: [39],
  where: "From the Sermon on the Mount, spoken to ordinary people living under Roman occupation.",
  card: "Jesus asks for something harder than tolerance: meet cruelty with kindness, and pray for the people who make life hard.",
  meaning: "This is one of the hardest things Jesus said. It isn't a call to stay in harm's way or let abuse continue. It's a refusal to let someone else's cruelty decide how you act. He goes further: love your enemies and pray for them, because that is how God treats people, sending sun and rain on everyone.",
  suggest: [["want to say something cutting", "pause and ask, “Is this kind? Is this necessary?”"], ["feel contempt for someone who sees things differently", "say their name and, “They are a person. I don't have to hate them.”"], ["see the person I can't stand", "do one small thing to serve them, even if it's only praying for them and for my own patience", true]]
}, {
  id: "judge",
  path: "relationships",
  name: "Don't Judge Others — Look at Your Own Eye First",
  speaks: "Judging",
  passage: "Matthew 7:1–5",
  keyRef: "Matthew 7:3",
  key: [3],
  where: "From the Sermon on the Mount, near its end.",
  card: "Jesus pictures someone with a beam in their own eye trying to pick a speck out of a friend's. It's meant to be funny, and it lands.",
  meaning: "Jesus isn't saying never notice right and wrong. He's naming how quickly we spot other people's faults while missing our own. Deal with your own part first, and you'll see clearly enough to actually help.",
  suggest: [["catch myself judging someone who thinks differently", "remind myself I'm just as broken, and look at my own part first"], ["start to complain about someone", "name one thing I might be getting wrong too"], ["lie in bed replaying someone's faults", "ask God to show me one thing in me to work on instead", true]]
}, /* ── Anxiety ── Library-2 tag (Anxiety & Mental Health): Do Not Worry, Ask in My Name. Plus Come to Me and the Lord's Prayer from the library, with Tiny Habits anxiety habits. */
{
  id: "worry-a",
  pid: "worry",
  path: "anxiety",
  name: "Do Not Worry About Tomorrow",
  speaks: "One day at a time",
  passage: "Matthew 6:25–34",
  keyRef: "Matthew 6:34",
  key: [34],
  where: "From the Sermon on the Mount, spoken on a hillside in Galilee to a crowd of ordinary working people.",
  card: "Jesus asks what worrying has ever added to a single hour, and offers a smaller unit to live in: today.",
  meaning: "Anxiety is often about a future that hasn't arrived. Jesus isn't telling anxious people to snap out of it. He brings attention back to today, where most things are manageable, and points to birds and wildflowers as evidence of a Father who knows what you need. His question is a gentle one: has worrying ever actually helped?",
  suggest: [["notice anxiety rising in my body", "take three slow breaths, name the worry, and ask, “Is this today's problem or tomorrow's?”"], ["get into bed", "write down one thing I can't control and say, “This is not mine to carry tonight.”"], ["find myself worrying", "name the worry and say, “I release this to you, Jesus. Give me peace, and the wisdom to know my part.”", true]]
}, {
  id: "rest-a",
  pid: "rest",
  path: "anxiety",
  name: "Come to Me, All Who Are Weary",
  speaks: "Overwhelmed",
  passage: "Matthew 11:28–30",
  keyRef: "Matthew 11:28",
  key: [28],
  where: "Spoken to crowds in Galilee, just after Jesus thanked God that ordinary people grasped what the experts missed.",
  card: "When everything feels like too much, Jesus doesn't add to the pile. He offers rest, and to carry the load with you.",
  meaning: "A yoke let two animals share one load. Jesus' offer to tired, overwhelmed people isn't another task to get right. It's company: walk with him, learn his gentler pace, and let him take some of the weight.",
  suggest: [["feel overwhelmed by everything I have to do", "pick the one thing that matters most today and set the rest down for now"], ["finish a hard conversation or hear hard news", "go outside for five minutes before responding to anything"], ["wake up anxious", "say one honest sentence about what I'm afraid of, then one of thanks", true]]
}, {
  id: "askname",
  path: "anxiety",
  name: "Ask in My Name and You Will Receive",
  speaks: "Unmet needs",
  passage: "John 16:20–24",
  keyRef: "John 16:24",
  key: [24],
  where: "Said to his friends on the night before he died, when he knew they were about to be frightened and grieving.",
  card: "On the night before his death, Jesus told his frightened friends their grief would turn to joy, and invited them to ask.",
  meaning: "Jesus told his friends that sorrow was coming, and that it wouldn't last. Then he invited them to bring what they needed to God directly, in his name. This isn't a formula for getting whatever you want. It's an invitation to stop carrying unmet needs in silence.",
  suggest: [["notice a worry I keep circling", "write it down in one plain sentence, as if handing it to someone"], ["feel the weight of a hard day", "name the need underneath the worry, out loud"], ["find myself worrying about an unmet need", "take a minute to pray that God meets that need somehow, in Jesus' name", true]]
}, {
  id: "prayer",
  path: "anxiety",
  name: "Pray Like This — The Lord's Prayer",
  speaks: "Words when you have none",
  passage: "Matthew 6:5–13",
  keyRef: "Matthew 6:9–13",
  key: [9, 10, 11, 12, 13],
  where: "From the Sermon on the Mount, right after Jesus says prayer doesn't need many words.",
  card: "When anxiety leaves you without words, Jesus gave some. Daily bread, forgiveness, protection: a whole life in five lines.",
  meaning: "Jesus taught a short prayer that covers nearly everything: who God is, his kingdom here and now, bread for today, forgiveness given and received, and protection from harm. Notice that it asks for today's bread, not next year's. It's worth saying slowly, noticing which line catches.",
  suggest: [["wake up", "read the prayer once before I check my phone"], ["buckle my seatbelt", "say the Lord's Prayer slowly and notice which line speaks to today", true], ["feel panic starting", "say just one line: “Give us this day our daily bread.”", true]]
}, /* ── Purpose & meaning ── Library-2 tag (Purpose & Meaning): the Vine, Talents, the Sower. Plus Light of the World (Tiny Habits doc) and Servant leadership (library). */
{
  id: "vine",
  path: "purpose",
  name: "Remain in Me — I Am the Vine",
  speaks: "Staying connected",
  passage: "John 15:1–8",
  keyRef: "John 15:5",
  key: [5],
  where: "Said to his friends on his last night with them, as he prepared them for life without him.",
  card: "Jesus says a fruitful life starts with staying close to him. Just as fruit grows from connected branches.",
  meaning: "Jesus describes himself as the vine and us as the branches. A branch cut off from the vine dries up, however hard it tries. Connected, it bears fruit without straining. Purpose, here, isn't something you manufacture. It grows out of staying connected to him.",
  suggest: [["start my day", "ask, “What would a fruitful day look like, rather than a busy one?”"], ["feel like I'm running on empty", "stop and ask, “What am I connected to right now?”"], ["pick up my phone in the morning", "read a few verses from one of the Gospels first, and thank Jesus for guiding my day", true]]
}, {
  id: "talents",
  path: "purpose",
  name: "Don't Hide Your Talents",
  speaks: "Using what you have",
  passage: "Matthew 25:14–30",
  keyRef: "Matthew 25:21",
  key: [21],
  where: "A story Jesus told in his last days in Jerusalem. A “talent” was a large sum of money; this story is how the word came to mean a gift.",
  card: "Three servants are trusted with money. Two put it to work. One buries his out of fear. Learn what it means to use what we're given.",
  meaning: "Your abilities are gifts, not trophies. In the story, the servants given more and given less are praised in exactly the same words for using what they had. The one rebuked is the one who buried his out of fear. The point isn't how much you were given. It's whether fear keeps you from using it.",
  suggest: [["feel purposeless or unmotivated", "write down one person I can encourage today, and do it within 10 minutes"], ["wake up on a weekend morning", "pick one way to use my particular skills for someone else today"], ["have my morning coffee", "write down one way I can use what God has given me to serve someone today", true]]
}, {
  id: "light",
  path: "purpose",
  name: "You Are the Light of the World",
  speaks: "Already enough",
  passage: "Matthew 5:13–16",
  keyRef: "Matthew 5:14",
  key: [14],
  where: "From the very start of the Sermon on the Mount, to a crowd of ordinary people.",
  card: "Jesus didn't tell people to go find a purpose. He told them they were already the light of the world.",
  meaning: "Jesus didn't say “find your purpose.” He said you already are light. The only question is whether you let it shine or cover it up. That takes the pressure off searching for a grand calling and puts it into who you already are and what you already do.",
  suggest: [["finish a task at work or home", "ask, “Did this help anyone?” and if not, note one way it could tomorrow"], ["accomplish something I'm proud of", "ask, “Who taught me to do this?” and thank them"], ["walk into a room", "ask God to let some good shine through me here", true]]
}, {
  id: "servant",
  path: "purpose",
  name: "Whoever Wants to Be a Leader Must Be a Servant",
  speaks: "Greatness in service",
  passage: "Mark 10:35–45",
  keyRef: "Mark 10:45",
  key: [45],
  where: "Two of his closest friends had just asked Jesus for the top seats in his coming kingdom.",
  card: "Two of Jesus' friends asked him for the best seats. He told them greatness is measured by how you serve.",
  meaning: "James and John wanted status. Jesus told them the world's rulers lord it over people, but it isn't to be that way with his followers: whoever wants to be great must serve. He held himself to the same rule. When life is about being seen, it's exhausting. When it's about serving someone, its meaning deepens.",
  suggest: [["sit down to start work", "ask, “Who am I serving today?” and write one name"], ["feel overlooked or undervalued", "remember one person I helped recently, and let that be enough"], ["walk into a meeting", "focus on being humble and open instead of being right"]]
}, {
  id: "sower",
  path: "purpose",
  name: "Trust and Commit",
  speaks: "Crowded out",
  passage: "Matthew 13:1–9, 18–23",
  keyRef: "Matthew 13:23",
  key: [23],
  where: "Jesus told this story from a boat to a crowd on the shore of the Sea of Galilee, then explained it to his closest followers.",
  card: "You are the soil in which things grow - what kind of soil will you be?",
  meaning: "Not every seed takes. Some is snatched away, some springs up and withers, and some is choked by thorns, which Jesus says are life's worries and the lure of wealth. The seed on good soil multiplies. It's up to us to prepare our hearts to be that soil, and not let what matters get crowded out.",
  suggest: [["realize I've been busy all day and nothing mattered", "name one thing that crowded out what matters, and one thing I'll protect tomorrow"], ["open a news or social app", "ask first, “Is this good soil or thorns for me today?”"], ["feel burned out", "remind myself I can be good soil, and ask God to make my faith childlike again", true]]
}];
const tById = id => TEACHINGS.find(t => t.id === id);
const inPath = p => TEACHINGS.filter(t => t.path === p);
const pidOf = t => t.pid || t.id;
const topicOf = h => tById(h.teachingId).path;

/* Daily verse: Jesus' words, matched to the person's path. Text is read from PASSAGES (BSB).
   In the live app the same passage ids would be requested from the YouVersion Platform API (BSB = version 3034). */
const DAILY = {
  relationships: [["forgive", [22], "Matthew 18:22", "Has something you forgave come back? You're allowed to forgive it again."], ["forgive", [33], "Matthew 18:33", "Think of one mercy you've been shown. Pass a little of it on today."], ["reconcile", [24], "Matthew 5:24", "Is there a message you've been putting off? Draft it today, even if you don't send it yet."], ["reconcile", [25], "Matthew 5:25", "Settle one small friction early today, before it grows."], ["feet", [14], "John 13:14", "Do one humble, unglamorous thing for someone today."], ["feet", [17], "John 13:17", "Knowing isn't the point. Do one kind thing you already know you should."], ["cheek", [44], "Matthew 5:44", "Say one honest sentence of goodwill for the person you find hardest."], ["cheek", [46], "Matthew 5:46", "Be kind today to someone who can't pay you back."], ["judge", [1], "Matthew 7:1", "Catch one judgment today before it turns into words."], ["judge", [5], "Matthew 7:5", "Before you correct someone today, name your own part first."], ["give", [37], "Luke 6:37", "Let one grudge go a little looser today."]],
  anxiety: [["worry", [27], "Matthew 6:27", "Ask today's worry: has it added a single hour?"], ["rest", [28], "Matthew 11:28", "Name the heaviest thing you're carrying today. You don't have to fix it."], ["askname", [24], "John 16:24", "Ask for what you need today, plainly, instead of carrying it in silence."], ["prayer", [11], "Matthew 6:11", "Ask for today's bread only. Tomorrow's can wait."], ["worry", [26], "Matthew 6:26", "When worry shows up, look out a window for ten seconds."], ["rest", [29], "Matthew 11:29", "Do one task today gently instead of fast."], ["askname", [22], "John 16:22", "Sorrow now doesn't get the last word. Notice one small joy today."], ["worry", [32], "Matthew 6:32", "Name one need out loud today. You aren't the only one who knows about it."], ["prayer", [12], "Matthew 6:12", "Let one thing go today, the way you'd want to be let go."], ["rest", [30], "Matthew 11:30", "Set down one burden today that nobody asked you to carry."], ["askname", [20], "John 16:20", "If today is heavy, let it be heavy. Jesus said grief can turn."], ["prayer", [9, 10, 11, 12, 13], "Matthew 6:9–13", "Say the prayer once, slowly, and notice which line catches."], ["worry", [34], "Matthew 6:34", "Deal with today's trouble today. Tomorrow's can wait until tomorrow."]],
  purpose: [["vine", [4], "John 15:4", "Stay close to one good thing today rather than chasing ten."], ["talents", [25], "Matthew 25:25", "Name one thing you've held back out of fear. Take one small step with it."], ["light", [15], "Matthew 5:15", "Don't hide one good thing you could do today."], ["servant", [43], "Mark 10:43", "Measure today by who you helped, not what you won."], ["sower", [22], "Matthew 13:22", "Notice one worry that crowded out what matters today."], ["vine", [8], "John 15:8", "Look for one small piece of good fruit in your day."], ["talents", [15], "Matthew 25:15", "Stop comparing your share. Use the one you were given."], ["light", [16], "Matthew 5:16", "Do one good thing today where someone can see it, and let it point beyond you."], ["servant", [45], "Mark 10:45", "Ask once today: who can I serve right now?"], ["sower", [8], "Matthew 13:8", "Small seeds still grow. Plant one today."], ["vine", [5], "John 15:5", "Before you push harder today, check what you're connected to."], ["talents", [21], "Matthew 25:21", "Be faithful with one small thing today."], ["light", [14], "Matthew 5:14", "You don't need to find your purpose today. Let a little light out where you are."], ["sower", [23], "Matthew 13:23", "Protect one thing that matters today from getting crowded out."]],
  financial: [["worry", [34], "Matthew 6:34", "Deal with today's money question today. Tomorrow's can wait until tomorrow."], ["treasure", [21], "Matthew 6:21", "Notice one place your money went this week. What does it say you care about?"], ["worry", [26], "Matthew 6:26", "When worry shows up, look out a window for ten seconds."], ["greed", [15], "Luke 12:15", "Name one thing you value that you couldn't buy."], ["give", [38], "Luke 6:38", "Give one small thing today: a few dollars, a few minutes, a kind word."], ["worry", [27], "Matthew 6:27", "Ask of today's worry: has it added anything?"], ["masters", [10], "Luke 16:10", "Give one small money decision your full attention today."], ["worry", [33], "Matthew 6:33", "Before the first money decision today, ask what comes first."], ["treasure", [24], "Matthew 6:24", "Notice one moment today when money is giving the orders."], ["widow", [3, 4], "Luke 21:3–4", "Small counts. Offer one small thing without apologizing for its size."], ["least", [40], "Matthew 25:40", "Look for one ordinary need near you today."], ["treasure", [20], "Matthew 6:20", "Put a little into something that can't wear out: a person, a kindness."], ["give", [36], "Luke 6:36", "Go easy on someone about money today. That can include you."], ["greed", [21], "Luke 12:21", "What would “rich toward God” look like in one choice today?"]],
  explore: [["rest", [28], "Matthew 11:28", "Notice what you're carrying today. You don't have to fix it. Just name it."], ["ask", [7], "Matthew 7:7", "Ask one honest question today, out loud or on paper."], ["child", [3], "Matthew 18:3", "Let one thing surprise you today."], ["prodigal", [20], "Luke 15:20", "Picture being seen from a long way off, and welcomed anyway."], ["loved", [30, 31], "Matthew 10:30–31", "When you criticize yourself today, come back to this line."], ["kingdom", [44], "Matthew 13:44", "Watch for one moment today that feels like finding something good."], ["rest", [29], "Matthew 11:29", "Try doing one task today gently rather than fast."], ["ask", [8], "Matthew 7:8", "Keep one question open today instead of settling it."], ["prodigal", [32], "Luke 15:32", "Is there anything you've written off that could still come back?"], ["child", [4], "Matthew 18:4", "Say “I don't know” once today and mean it."], ["kingdom", [45, 46], "Matthew 13:45–46", "What would you trade a lot for? Notice what your answer tells you."], ["ask", [11], "Matthew 7:11", "Notice one good thing you were given today that you didn't earn."], ["rest", [30], "Matthew 11:30", "Put down one burden today that nobody actually asked you to carry."], ["loved", [29], "Matthew 10:29", "Notice something small today. Jesus says nothing small goes unnoticed."]]
};

/* Founder's letter. s = the short version shown first; f = Doug's full original, shown after "Learn more".
   A block with only s (or only f) appears in just that version. */
const LETTER = {
  eyebrow: "A founder's letter to the curious",
  title: "Experiencing The Way",
  sig: "Doug, founder of The Way",
  whyTitle: "Why Jesus, specifically?",
  more: "Learn more",
  less: "Show the shorter version",
  moreNote: "Read the full letter, including the parts summarized above.",
  main: [{
    s: "This app is designed to help you explore faith and spirituality more deeply and easily, by helping you experience it in relevant ways. “The Way” applies Biblical wisdom to life's desires and challenges, with a focus on how Jesus taught us to live.",
    f: "This app is designed to help you more deeply and easily explore faith and spirituality by helping you experience it in relevant ways. “The Way” uses Biblical wisdom applied to life desires and challenges with a focus on how Jesus taught us to live. We do this because we believe it to be true and relevant: few texts have survived thousands of years of scrutiny while impacting billions of people’s lives. In fact, the laws and social norms that give us freedom to live safely and joyfully in our western culture are largely drawn from Biblical teaching."
  }, {
    s: "My hope is that you will have an open mind and accept the possibility that the historical person of Jesus could be who he claimed to be. Maybe you already accept this. Maybe you've never really thought about it, or maybe it is a hard ask. Regardless, the goal is to help you learn more deeply what he taught, reflect on whether it makes sense, and begin applying it to your life so you can see personally whether it is true and meaningful.",
    f: "My hope is that you will have an open mind and accept the possibility that the historical person of Jesus could be who he claimed to be. Maybe you already accept this. Maybe you’ve never really thought about it or maybe it is a hard ask. Regardless, the goal of this app-led experience is to help you learn more deeply what he taught, reflect on whether it makes sense, and begin applying it to your life so you can see personally whether it is true and meaningful. We’re not trying to “test God,” but rather to see how following him can change our lives."
  }, {
    s: "While I feel somewhat guilty introducing another digital experience into a world I believe was designed for meaningful personal and spiritual interaction, the app is a tool that attempts to present information in a relevant and convenient way. If you find the app begins to get in the way of your spiritual journey, we'll recommend other practices you can follow using a paper Bible and a journal.",
    f: "While I feel somewhat guilty introducing another digital experience into a world I believe was designed for meaningful personal and spiritual interaction, the app is a tool that attempts to present information in a relevant and convenient way. It can help you easily reflect on how your spiritual engagement is impacting your emotional and physical life. If you find the app begins to get in the way of your spiritual journey, we’ll recommend other practices you can follow using a paper Bible and journal."
  }, {
    s: "I'm not here to convince you of anything other than to take time to learn, experience life with Jesus, and come to your own conclusions.",
    f: null
  }],
  why: [{
    s: "The teachings here are based on the recorded words of Jesus, who you have likely heard about but may not really know. Some people have misperceptions of Jesus based on unattractive actions of people calling themselves Christians, content shared on social media, pop culture, or even experience with faith-based organizations.",
    f: "The app teachings are based on the recorded words of Jesus, who you have likely heard about, but may not really know. Some people have misperceptions of Jesus based on unattractive actions of people calling themselves Christians, content shared on social media, pop culture, or even experience with faith-based organizations."
  }, {
    s: "My humble understanding of Jesus is that he is one “person” of our complex supernatural creator, who took on human form so that we could live with and learn from him in a human relationship. He walked among us, taught us, loved us, and reprimanded those who were too busy focusing on ritual or personal gain over obedience and love.",
    f: "My humble understanding of Jesus is that he is one “person” of our complex supernatural creator. The Bible explains Him to us as present and involved in all that has been made, and who took on human form as the physical “son,” so that we could live with and learn from him in a human relationship. He walked among us, taught us, loved us and reprimanded those who were too busy focusing on ritual or personal gain over obedience and love."
  }, {
    s: "Instead of coming as a mighty king to conquer human kingdoms, he taught love, forgiveness, sacrifice, and deep personal connection to God. He taught that serving others is the way of leaders.",
    f: "Jesus spent roughly 33 years on Earth, with his final years focused on teaching and clarifying the faith of the Israelites (people we call Jewish today) and ultimately fulfilling the Israelite prophets’ predictions of a messiah who would come to create a new kingdom. Instead of coming as a mighty king to conquer human kingdoms, he taught love, forgiveness, sacrifice, and deep personal connection to God. He taught that serving others is the way of leaders. He performed miracles that were unexplainable in human experience and amazing enough to be recorded and shared for two thousand years. As a final act on Earth, Jesus humbly gave up his human life so we could have the opportunity to experience true grace and love with our creator and each other."
  }, {
    s: "While you may not yet believe this history of Jesus, I would ask you to pause and reflect on his original followers, who were crushed by his death on the cross and then surprised and elated when he returned to them in person. The fact that they were surprised gives me hope, as we seem conditioned to doubt supernatural things.",
    f: "While you may not yet believe this history of Jesus, I would ask you to pause and reflect on Jesus’ original followers who lived with him for 3 years, witnessed his teaching and miracles, and were temporarily crushed by his horrific death on the cross. But that wasn't the end of the story - they were surprised and elated when he actually returned to them in person."
  }, {
    s: null,
    f: "The fact that they were surprised gives me hope, as we seem conditioned to doubt supernatural things – even if we have witnessed or experienced them. These followers, and many since, spent the rest of their lives teaching others about Jesus and growing his “church” – often experiencing imprisonment, personal sacrifice and torturous deaths. If they hadn’t, the world would be an entirely different place. We can easily look at the cultures of the world not based on Christian values and see challenges they face. We can also look around us and see the results of claiming to be “Christian” while not actually practicing what Jesus taught. To know and ignore is much worse than to just be ignorant."
  }, {
    s: null,
    f: "It is hard to imagine his followers doing this if they didn’t fully experience, believe, and trust that Jesus is alive. But I’m not here to convince you of anything other than to take time to learn, experience life with Jesus and come to your own conclusions. I hope you decide to take a bold step to open your heart and mind, experience what Jesus taught and see how it can bring joy and strength to your life and the lives of people around you. You are supernaturally loved and can become supernaturally connected."
  }]
};
const JOURNEY = [["skeptic", "Skeptical about spiritual things, but will try"], ["curious", "Spiritually curious and actively exploring"], ["struggle", "I believe, but struggle to practice"], ["returning", "Returning after time away"], ["following", "Actively following Jesus"], ["otherfaith", "Following a non-Christian faith"]];
const isSeeker = j => !j || j === "skeptic" || j === "curious" || j === "otherfaith";
const AREAS = [{
  id: "financial",
  t: "Financial health",
  s: "Money worry, bills, or never feeling like it's enough",
  live: true
}, {
  id: "relationships",
  t: "Relationships",
  s: "Challenges with people in your life",
  live: true
}, {
  id: "anxiety",
  t: "Anxiety",
  s: "Feeling overwhelmed by life",
  live: true
}, {
  id: "purpose",
  t: "Purpose & meaning",
  s: "Finding what matters",
  live: true
}, {
  id: "work",
  t: "Work stress & burnout",
  s: "Exhausted, overlooked, or losing meaning"
}, {
  id: "loneliness",
  t: "Loneliness",
  s: "Feeling unseen or on your own"
}];
const PRAYER = {
  relationships: "God, I can't fix this on my own. Show me my part, and help me take one step.",
  anxiety: "God, I'm carrying more than I can hold. Help me put down what isn't mine to carry today.",
  purpose: "God, show me one way to be useful to someone today.",
  financial: "God, I have what I need for today. Help me trust you with tomorrow.",
  explore: "If there is something beyond me and the world I'm in, help me begin to feel it and want to learn more about it."
};
const MOMENTS = [{
  id: "sunrise",
  label: "At sunrise",
  desc: "As the day begins",
  platforms: ["ios", "android"],
  perm: "Uses your approximate location once, to know when the sun rises where you are.",
  keys: ["morning", "wake", "coffee", "sunrise", "sit up in bed", "brushing", "mirror"]
}, {
  id: "sunset",
  label: "At sunset",
  desc: "As the day winds down",
  platforms: ["ios", "android"],
  perm: "Uses your approximate location once, to know when the sun sets where you are.",
  keys: ["evening", "dinner", "night", "sunset", "bed", "lie awake", "end of a long day"]
}, {
  id: "workday-end",
  label: "When my workday ends",
  desc: "After the last event on your calendar",
  platforms: ["ios", "android"],
  perm: "Asks to read your calendar. Your events stay on your phone.",
  keys: ["laptop", "workday", "end of a long day", "plan my week", "review my budget"]
}, {
  id: "arrive-home",
  label: "When I arrive home",
  desc: "Your home area only",
  platforms: ["ios"],
  perm: "Asks to use your location in the background. Only the area around home is watched.",
  keys: ["home", "get home", "door", "dinner"]
}, {
  id: "open-apps",
  label: "When I open apps I choose",
  desc: "A pause screen shows your habit first",
  platforms: ["ios"],
  perm: "Asks for Screen Time access. We never see which apps you use or for how long.",
  keys: ["bank", "balance", "budget", "bill", "spend", "purchase", "cart", "check out", "shop", "buy", "social", "scroll", "accounts", "compare"]
}, {
  id: "drive-end",
  label: "When I finish a drive",
  desc: "After you park, never while driving",
  platforms: ["android"],
  perm: "Asks to recognize physical activity, so we can tell when a drive has ended.",
  keys: ["drive", "car", "commute", "park"]
}];
const momentById = id => MOMENTS.find(m => m.id === id);
const fitScore = (m, h) => {
  const t = `${h.trigger} ${h.action}`.toLowerCase();
  return m.keys.filter(k => t.includes(k)).length;
};
const habitStatement = h => `When I ${h.trigger}, I will ${h.action}`;
const to12 = v => {
  const [H, M] = v.split(":").map(Number);
  return `${H % 12 || 12}:${pad(M)} ${H >= 12 ? "PM" : "AM"}`;
};

/* ─────────── UTILITIES ─────────── */
const STORE_KEY = "the-way-onboarding-v3";
const blank = () => ({
  onboarded: false,
  journey: null,
  path: null,
  interest: [],
  baseline: null,
  start: null,
  habits: [],
  checkins: [],
  reflections: [],
  saved: [],
  rungs: [],
  later: []
});
function load() {
  try {
    const s = localStorage.getItem(STORE_KEY);
    return s ? {
      ...blank(),
      ...JSON.parse(s)
    } : blank();
  } catch (e) {
    return blank();
  }
}
function persist(d) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(d));
  } catch (e) {}
}
const pad = n => String(n).padStart(2, "0");
const dkey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const daysAgo = n => {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() - n);
  return d;
};
const weekDays = (offset = 0) => {
  const t = daysAgo(0);
  const start = new Date(t);
  start.setDate(t.getDate() - t.getDay() + offset * 7);
  return Array.from({
    length: 7
  }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
};
const isFuture = d => dkey(d) > dkey(new Date());
const DOW = ["S", "M", "T", "W", "T", "F", "S"];
const fmtShort = d => d.toLocaleDateString(undefined, {
  month: "short",
  day: "numeric"
});
const uid = () => Math.random().toString(36).slice(2, 9);
const dayNumber = data => {
  if (!data.start) return 1;
  const a = new Date(data.start + "T12:00");
  return Math.max(1, Math.round((daysAgo(0) - a) / 86400000) + 1);
};
const activeHabits = data => data.habits.filter(h => !h.paused);
const daysSince = key => key ? Math.max(0, Math.round((daysAgo(0) - new Date(key + "T12:00")) / 86400000)) : 0;
/* One "starting line" question per topic. 1 is always the harder end, 5 the easier one. */
const FOCUS = {
  financial: {
    q: "How do you feel about money right now?",
    labels: ["Very stressed", "Mixed", "At peace"],
    short: "Feelings about money"
  },
  relationships: {
    q: "How are things with the people who are hardest for you right now?",
    labels: ["Very strained", "Mixed", "At peace"],
    short: "Hard relationships"
  },
  anxiety: {
    q: "How steady do you feel in your life right now?",
    labels: ["Overwhelmed", "Up and down", "Steady"],
    short: "Feeling steady"
  },
  purpose: {
    q: "How much do you feel your life matters in the world?",
    labels: ["Not much", "Somewhat", "A lot"],
    short: "Sense of purpose"
  }
};
function deltaRows(from, to, topics) {
  const rows = [];
  if (!from || !to) return rows;
  topics.forEach(tp => {
    const a = from.focus && from.focus[tp],
      b = to.focus && to.focus[tp];
    if (a && b) rows.push([FOCUS[tp].short, a, b]);
  });
  ["inner", "curiosity"].forEach(k => {
    if (from[k] && to[k]) rows.push([SCALES[k].short, from[k], to[k]]);
  });
  return rows;
}
function refFor(id) {
  const [pid, vs] = id.split(":");
  for (const list of Object.values(DAILY)) {
    const e = list.find(x => x[0] === pid && x[1].join("-") === vs);
    if (e) return e[2];
  }
  const t = TEACHINGS.find(x => pidOf(x) === pid && x.key.join("-") === vs);
  return t ? t.keyRef : "";
}

/* A verse lifted out of a longer speech can carry half a pair of quotation marks. Tidy the display copy only. */
function tidy(t) {
  let s = t.trim();
  const o = (s.match(/“/g) || []).length,
    c = (s.match(/”/g) || []).length;
  if (c > o) s = s.replace(/”(?=[^”]*$)/, "");else if (o > c) s = o === 1 && s.startsWith("“") ? s.slice(1) : s + "”";
  if (s.endsWith("’") && !s.includes("‘")) s = s.slice(0, -1);
  return s.trim();
}
function verseText(pid, verses) {
  const out = [];
  ((window.PASSAGES || {})[pid] || []).forEach(b => (b.segs || []).forEach(s => {
    if (verses.includes(s.v)) out.push(s.t);
  }));
  return tidy(out.join(" "));
}
/* ─────────── CONTENT EDITING (admin) ───────────
   Every on-screen string passes through __t() (added automatically by the build step).
   Live edits are stored in the page's shared database (collection "content"), keyed by the original wording,
   and applied here for every viewer. Scripture text is not in the editable set. */
let OV = {},
  REV = {};
const EDIT = {
  on: false,
  open: null
};
const ORIG_STR = new WeakMap();
function walkOv(obj) {
  if (!obj || typeof obj !== "object") return;
  let o = ORIG_STR.get(obj);
  if (!o) {
    o = {};
    ORIG_STR.set(obj, o);
  }
  Object.keys(obj).forEach(k => {
    const v = obj[k];
    if (typeof v === "string" || Object.prototype.hasOwnProperty.call(o, k)) {
      if (!Object.prototype.hasOwnProperty.call(o, k)) o[k] = v;
      const orig = o[k];
      obj[k] = Object.prototype.hasOwnProperty.call(OV, orig) ? OV[orig] : orig;
    } else if (v && typeof v === "object") walkOv(v);
  });
}
function applyOverrides(ov) {
  OV = ov;
  REV = {};
  Object.keys(ov).forEach(orig => {
    REV[ov[orig]] = orig;
  });
  [TEACHINGS, DAILY, PATHS, AREAS, JOURNEY, FOCUS, SCALES, PRAYER, MOMENTS, LETTER].forEach(walkOv);
}
function __t(v) {
  if (typeof v !== "string") return v;
  let key = v,
    text = v;
  if (Object.prototype.hasOwnProperty.call(REV, v)) key = REV[v];else if (Object.prototype.hasOwnProperty.call(OV, v)) text = OV[v];
  if (!EDIT.on || !(window.__KNOWN && window.__KNOWN.has(key))) return text;
  return React.createElement("span", {
    className: "ed" + (key !== text ? " changed" : ""),
    title: "Edit this text",
    onClick: e => {
      e.preventDefault();
      e.stopPropagation();
      if (EDIT.open) EDIT.open(key, text);
    }
  }, text);
}
function hashKey(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return "t" + (h >>> 0).toString(16) + "-" + str.length;
}
function todaysVerse(data) {
  /* One verse a day. With two practices, days alternate between them; each practice opens on its own key verse. */
  const act = activeHabits(data);
  const n = act.length || 1;
  const day = dayNumber(data);
  const h = act[(day - 1) % n];
  const t = h ? tById(h.teachingId) : null;
  const path = t ? t.path : data.path || "financial";
  let list = DAILY[path];
  let k = day - 1;
  if (t) {
    const pid = pidOf(t),
      keyId = `${pid}:${t.key.join("-")}`;
    const rest = [...list.filter(e => e[0] === pid), ...list.filter(e => e[0] !== pid)].filter(e => `${e[0]}:${e[1].join("-")}` !== keyId);
    list = [[pid, t.key, t.keyRef, "This is the line your habit comes from. Read it once, slowly."], ...rest];
    k = Math.floor(daysSince(h.created) / n);
  }
  const e = k === 0 ? list[0] : list.slice(1)[(k - 1) % (list.length - 1)];
  const vt = TEACHINGS.find(x => x.path === path && pidOf(x) === e[0]) || TEACHINGS.find(x => pidOf(x) === e[0]);
  return {
    tid: vt.id,
    pid: e[0],
    verses: e[1],
    ref: e[2],
    carry: e[3],
    text: verseText(e[0], e[1]),
    id: `${e[0]}:${e[1].join("-")}`,
    topic: path,
    multi: act.length > 1
  };
}
function sampleData(day) {
  const dateOf = i => dkey(daysAgo(day - i)); /* i = day number, 1-based */
  const h1 = {
    id: "h-money",
    teachingId: "worry",
    trigger: "check my bank balance",
    action: "take one slow breath and say, “I have what I need for today.”",
    reminders: [{
      type: "time",
      time: "7:00 AM"
    }],
    created: dateOf(1)
  };
  const h2 = {
    id: "h-rel",
    teachingId: "forgive",
    trigger: "realize someone has made me angry",
    action: "say to myself, “I want to be forgiven for my missteps, so I'll forgive theirs. They have no hold over me.”",
    reminders: [{
      type: "time",
      time: "9:00 PM"
    }],
    created: dateOf(3)
  };
  const habits = day >= 8 ? [h1, h2] : [h1];
  const p1 = [1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1],
    p2 = [1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1];
  const notes = {
    3: "Felt the tightness in my chest ease a little.",
    6: "Checked the balance twice today. The breath helped the second time.",
    10: "Paid rent. Said it out loud. Weirdly calming."
  };
  const checkins = [];
  for (let i = 1; i < day; i++) {
    const a = p1[(i - 1) % p1.length];
    checkins.push({
      date: dateOf(i),
      habitId: h1.id,
      did: !!a,
      meaningful: a ? i % 3 !== 2 : null,
      note: notes[i] || ""
    });
    if (day >= 8 && i >= 3) {
      const b = p2[(i - 3) % p2.length];
      checkins.push({
        date: dateOf(i),
        habitId: h2.id,
        did: !!b,
        meaningful: b ? i % 2 === 0 : null,
        note: i === 9 ? "Didn't snap back at him. Not sure he noticed. I did." : ""
      });
    }
  }
  const reflections = [];
  if (day >= 8) reflections.push({
    id: uid(),
    date: dateOf(7),
    practiced: 5,
    consistency: "patchy",
    focus: {
      financial: 3,
      relationships: 2
    },
    inner: 3,
    others: "same",
    spirit: "maybe",
    curiosity: 3
  });
  if (day >= 15) reflections.push({
    id: uid(),
    date: dateOf(14),
    practiced: 6,
    consistency: "consistent",
    focus: {
      financial: 4,
      relationships: 3
    },
    inner: 4,
    others: "positive",
    spirit: "maybe",
    curiosity: 4
  });
  const saved = day >= 15 ? ["worry:33", "treasure:21", "forgive:22"] : day >= 8 ? ["worry:33", "treasure:21"] : [];
  return {
    ...blank(),
    onboarded: true,
    journey: "skeptic",
    path: "financial",
    baseline: {
      inner: 2,
      curiosity: 2,
      focus: day >= 8 ? {
        financial: 2,
        relationships: 2
      } : {
        financial: 2
      }
    },
    start: dateOf(1),
    habits,
    checkins,
    reflections,
    saved,
    rungs: day >= 8 ? ["passage"] : []
  };
}

/* ─────────── ICONS ─────────── */
const Icon = {
  back: () => /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M15 18l-6-6 6-6"
  })),
  next: () => /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 6l6 6-6 6"
  })),
  check: () => /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12.5l4.5 4.5L19 7.5"
  })),
  x: () => /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 6l12 12M18 6L6 18"
  })),
  sun: () => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"
  })),
  chart: () => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 20h16"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 16v-4M12 16V8M17 16v-6"
  })),
  book: () => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5A1.5 1.5 0 0 1 4 17.5z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5c.8 0 1.5-.7 1.5-1.5z"
  })),
  info: () => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 11v5M12 7.5v.5"
  })),
  bell: () => /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10 20.5a2 2 0 0 0 4 0"
  })),
  /* Logo F, "Light reaching out": a gold light with three arcs widening toward the viewer. The light takes --dot (gold on light tiles), else the stroke colour. */
  path: ({
    size = 28
  }) => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "16",
    cy: "6",
    r: "3",
    style: {
      stroke: "var(--dot, currentColor)"
    }
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10.84 13.37A9 9 0 0 0 21.16 13.37"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7.4 18.29A15 15 0 0 0 24.6 18.29"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3.95 23.2A21 21 0 0 0 28.05 23.2"
  }))
};

/* ─────────── SHARED PIECES ─────────── */
function TopBar({
  onBack,
  step,
  total,
  right
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "topbar"
  }, __t(onBack ? /*#__PURE__*/React.createElement("button", {
    className: "back",
    onClick: onBack,
    "aria-label": "Back"
  }, /*#__PURE__*/React.createElement(Icon.back, null), __t("Back")) : /*#__PURE__*/React.createElement("span", null)), __t(total ? /*#__PURE__*/React.createElement("div", {
    className: "steps",
    "aria-label": `Step ${step} of ${total}`
  }, __t(Array.from({
    length: total
  }).map((_, i) => /*#__PURE__*/React.createElement("i", {
    key: i,
    className: i < step ? "on" : ""
  })))) : right || /*#__PURE__*/React.createElement("span", null)));
}
function Choice({
  on,
  onClick,
  title,
  sub,
  extra,
  dim
}) {
  return /*#__PURE__*/React.createElement("button", {
    className: `choice${on ? " on" : ""}${dim ? " dim" : ""}`,
    onClick: onClick,
    "aria-pressed": !!on
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "t",
    style: {
      display: "block"
    }
  }, __t(title)), __t(sub && /*#__PURE__*/React.createElement("span", {
    className: "s"
  }, __t(sub)))), __t(extra));
}
function HabitLines({
  h
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "habit"
  }, /*#__PURE__*/React.createElement("div", {
    className: "line"
  }, /*#__PURE__*/React.createElement("span", {
    className: "k"
  }, __t("When I")), /*#__PURE__*/React.createElement("span", {
    className: "v"
  }, __t(h.trigger))), /*#__PURE__*/React.createElement("div", {
    className: "line"
  }, /*#__PURE__*/React.createElement("span", {
    className: "k"
  }, __t("I will")), /*#__PURE__*/React.createElement("span", {
    className: "v"
  }, __t(h.action))));
}
function Scale({
  value,
  onChange,
  labels,
  name
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "scale",
    role: "radiogroup",
    "aria-label": name
  }, __t([1, 2, 3, 4, 5].map(n => /*#__PURE__*/React.createElement("button", {
    key: n,
    role: "radio",
    "aria-checked": value === n,
    className: value === n ? "on" : "",
    onClick: () => onChange(n)
  }, __t(n))))), /*#__PURE__*/React.createElement("div", {
    className: "scale-labels"
  }, /*#__PURE__*/React.createElement("span", null, __t(labels[0])), /*#__PURE__*/React.createElement("span", null, __t(labels[1])), /*#__PURE__*/React.createElement("span", null, __t(labels[2]))));
}
function WeekDots({
  days,
  doneSet,
  markToday
}) {
  const today = dkey(new Date());
  return /*#__PURE__*/React.createElement("div", {
    className: "week"
  }, __t(days.map((d, i) => {
    const k = dkey(d);
    const done = doneSet.has(k);
    const cls = [done ? "done" : "", isFuture(d) ? "future" : "", markToday && k === today && !done ? "today" : ""].join(" ");
    return /*#__PURE__*/React.createElement("div", {
      className: "day",
      key: i
    }, /*#__PURE__*/React.createElement("i", {
      className: cls
    }, __t(done && /*#__PURE__*/React.createElement(Icon.check, null))), __t(DOW[d.getDay()]));
  })));
}
const SCALES = {
  inner: {
    q: "Your mood, inner peace, and clarity lately",
    labels: ["Challenged", "Okay", "Peaceful"],
    short: "Inner life"
  },
  curiosity: {
    q: "How curious are you about Jesus and his relevance in your life?",
    labels: ["Not very", "Somewhat", "Very"],
    short: "Curiosity about Jesus"
  }
};

/* ─────────── ONBOARDING ─────────── */
function Welcome({
  go
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 22,
      paddingTop: 48,
      paddingBottom: 250
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "welcome-mark"
  }, /*#__PURE__*/React.createElement(Icon.path, {
    size: 34
  })), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t("The Way")), /*#__PURE__*/React.createElement("h1", {
    className: "h1",
    style: {
      fontSize: 34
    }
  }, __t("Try applying the wisdom of Jesus in your life"))), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t("Pick something on your mind. Learn what Jesus said about it. Decide how you can apply it in one small daily practice and see what happens.")), /*#__PURE__*/React.createElement("div", {
    className: "dock"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: () => go("intro")
  }, __t("Begin")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-quiet",
    onClick: () => go("letter")
  }, __t("Who's behind this, and why Jesus?")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-text",
    onClick: () => go("auth", {
      mode: "signin"
    })
  }, __t("I already have an account. Sign in")), /*#__PURE__*/React.createElement("p", {
    className: "small",
    style: {
      textAlign: "center",
      margin: "4px 0 0"
    }
  }, __t("No church background needed. Doubters welcome."))));
}
function Intro({
  go,
  back
}) {
  const [i, setI] = useState(0);
  const cards = [{
    eyebrow: "What this is",
    h: "A life experience, not a sermon.",
    body: /*#__PURE__*/React.createElement("p", {
      className: "prose"
    }, __t("Jesus gave us very useful advice about money, worry, love, and how to thrive in a challenging world. Choose a topic you care about, see what Jesus said, and this app will help you apply it in a small way for 14 days. Then judge the results for yourself!"))
  }, {
    eyebrow: "What this isn't",
    h: "A few things you won't find here.",
    body: /*#__PURE__*/React.createElement("ul", {
      className: "plain-list"
    }, __t(["Judgement or expectations of your engagement", "Therapy or financial advice", "A test of what you believe - just see what works", "Personal information made public"].map(t => /*#__PURE__*/React.createElement("li", {
      key: t
    }, /*#__PURE__*/React.createElement("span", {
      className: "x"
    }, /*#__PURE__*/React.createElement(Icon.x, null)), /*#__PURE__*/React.createElement("span", null, __t(t))))))
  }, {
    eyebrow: "How it works",
    h: "About three minutes to set up.",
    body: /*#__PURE__*/React.createElement("ul", {
      className: "plain-list"
    }, __t(["Pick a starting point", "Read what Jesus said", "Apply his wisdom in your daily routine", "Practice your habit & easily report progress"].map((t, n) => /*#__PURE__*/React.createElement("li", {
      key: t
    }, /*#__PURE__*/React.createElement("span", {
      className: "n"
    }, __t(n + 1)), /*#__PURE__*/React.createElement("span", null, __t(t))))))
  }];
  const c = cards[i];
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 22,
      paddingBottom: 190
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    onBack: i === 0 ? back : () => setI(i - 1),
    right: /*#__PURE__*/React.createElement("button", {
      className: "btn-text",
      style: {
        border: "none",
        background: "none",
        cursor: "pointer",
        fontWeight: 700
      },
      onClick: () => go("journey")
    }, __t("Skip intro"))
  }), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t(c.eyebrow)), /*#__PURE__*/React.createElement("h2", {
    className: "h1"
  }, __t(c.h))), __t(c.body), /*#__PURE__*/React.createElement("div", {
    className: "dock"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pips",
    "aria-label": `Card ${i + 1} of 3`
  }, __t(cards.map((_, n) => /*#__PURE__*/React.createElement("i", {
    key: n,
    className: n === i ? "on" : ""
  })))), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: () => i < 2 ? setI(i + 1) : go("journey")
  }, __t(i < 2 ? "Next" : "Let's start")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-text",
    onClick: () => go("letter")
  }, __t("Who's behind this, and why Jesus?"))));
}
function Letter({
  back,
  inApp
}) {
  const [full, setFull] = useState(false);
  const pick = b => full ? b.f : b.s;
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    onBack: back
  }), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t(LETTER.eyebrow)), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t(LETTER.title))), /*#__PURE__*/React.createElement("div", {
    className: "letter"
  }, __t(LETTER.main.map((b, i) => pick(b) ? /*#__PURE__*/React.createElement("p", {
    key: i
  }, __t(pick(b))) : null)), __t(!full && /*#__PURE__*/React.createElement("p", {
    style: {
      fontStyle: "italic",
      color: "var(--ink-2)"
    }
  }, __t(LETTER.sig)))), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10,
      borderTop: "1px solid var(--line)",
      paddingTop: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "h3"
  }, __t(LETTER.whyTitle)), /*#__PURE__*/React.createElement("div", {
    className: "letter"
  }, __t(LETTER.why.map((b, i) => pick(b) ? /*#__PURE__*/React.createElement("p", {
    key: i
  }, __t(pick(b))) : null)), __t(full && /*#__PURE__*/React.createElement("p", {
    style: {
      fontStyle: "italic",
      color: "var(--ink-2)"
    }
  }, __t(LETTER.sig))))), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-quiet",
    "aria-expanded": full,
    onClick: () => setFull(f => !f)
  }, __t(full ? LETTER.less : LETTER.more)), __t(!full && /*#__PURE__*/React.createElement("p", {
    className: "small",
    style: {
      textAlign: "center",
      margin: "-6px 0 0"
    }
  }, __t(LETTER.moreNote))), /*#__PURE__*/React.createElement("details", {
    className: "more"
  }, /*#__PURE__*/React.createElement("summary", null, __t("What happens to my answers?")), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t("Your answers are saved to your account, so they're there on any device where you sign in. Only you can see them. The Privacy Policy on the About tab has the details."))), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-quiet",
    onClick: back
  }, __t(inApp ? "Back" : "Back to getting started")));
}
function Journey({
  data,
  set,
  go,
  back
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 18,
      paddingBottom: 150
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    onBack: back,
    step: 1,
    total: 4
  }), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t("How would you describe your current spirituality?")), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t("There is no right answer - it just helps us tailor your experience."))), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10
    }
  }, __t(JOURNEY.map(([id, t]) => /*#__PURE__*/React.createElement(Choice, {
    key: id,
    title: t,
    on: data.journey === id,
    onClick: () => set({
      journey: id
    })
  })))), /*#__PURE__*/React.createElement("div", {
    className: "dock"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    disabled: !data.journey,
    onClick: () => go("choose")
  }, __t("Continue")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-text",
    onClick: () => {
      set({
        journey: null
      });
      go("choose");
    }
  }, __t("I'd rather not say"))));
}
function Choose({
  data,
  set,
  go,
  back
}) {
  const [pick, setPick] = useState(null);
  const next = () => {
    if (pick === "specific") go("area");else if (pick === "explore") {
      set({
        path: "explore"
      });
      go("baseline", {
        then: "browse"
      });
    } else {
      set({
        path: "explore"
      });
      go("baseline", {
        then: "one"
      });
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 18,
      paddingBottom: 130
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    onBack: back,
    step: 2,
    total: 4
  }), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t("What would help most right now?")), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t("Pick a starting point. You can take another road later."))), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Choice, {
    title: "Help with something I'm facing",
    sub: "Money, relationships, anxiety, or purpose",
    on: pick === "specific",
    onClick: () => setPick("specific")
  }), /*#__PURE__*/React.createElement(Choice, {
    title: "Learning more about who Jesus is",
    sub: "Start from what he said and what he was like",
    on: pick === "explore",
    onClick: () => setPick("explore")
  }), /*#__PURE__*/React.createElement(Choice, {
    title: "Not sure - show me something to start",
    sub: "We'll open one short teaching and you can go from there",
    on: pick === "one",
    onClick: () => setPick("one")
  })), /*#__PURE__*/React.createElement("div", {
    className: "dock"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    disabled: !pick,
    onClick: next
  }, __t("Continue"))));
}
function Area({
  data,
  set,
  go,
  back
}) {
  const [pick, setPick] = useState(AREAS.some(a => a.live && a.id === data.path) ? data.path : null);
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 18,
      paddingBottom: 130
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    onBack: back,
    step: 2,
    total: 4
  }), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t("What's weighing on you most?")), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t("Pick one to start. You can add another later. Tap a coming-soon area to tell us you'd want it."))), /*#__PURE__*/React.createElement(AreaList, {
    data: data,
    set: set,
    pick: pick,
    setPick: setPick
  }), /*#__PURE__*/React.createElement("div", {
    className: "dock"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    disabled: !pick,
    onClick: () => {
      set({
        path: pick
      });
      go("baseline", {
        then: "browse"
      });
    }
  }, __t("Continue"))));
}
function Baseline({
  data,
  set,
  go,
  back,
  params
}) {
  const topic = data.path;
  const hasFocus = topic && topic !== "explore";
  const [a, setA] = useState({});
  const items = [...(hasFocus ? [["focus", FOCUS[topic]]] : []), ["inner", SCALES.inner], ["curiosity", SCALES.curiosity]];
  const ready = items.every(([k]) => a[k]);
  const next = skip => {
    set({
      baseline: skip ? null : {
        inner: a.inner,
        curiosity: a.curiosity,
        focus: hasFocus ? {
          [topic]: a.focus
        } : {}
      }
    });
    params.then === "one" ? go("teaching", {
      id: "rest",
      first: true
    }) : go("browse", {
      path: topic
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 20,
      paddingBottom: 150
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    onBack: back,
    step: 3,
    total: 4
  }), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t("Your starting point")), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t("A quick snapshot of today")), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t("Let's capture your current state to help you see any movement over time."))), __t(items.map(([k, s], i) => /*#__PURE__*/React.createElement("div", {
    key: k,
    className: "stack",
    style: {
      gap: 10,
      borderTop: i ? "1px solid var(--line)" : "none",
      paddingTop: i ? 18 : 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "h3"
  }, __t(s.q)), /*#__PURE__*/React.createElement(Scale, {
    name: s.short,
    value: a[k],
    onChange: v => setA(x => ({
      ...x,
      [k]: v
    })),
    labels: s.labels
  })))), /*#__PURE__*/React.createElement("div", {
    className: "dock"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    disabled: !ready,
    onClick: () => next(false)
  }, __t("Continue")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-text",
    onClick: () => next(true)
  }, __t("Skip the snapshot"))));
}
function Browse({
  data,
  go,
  back,
  inApp,
  params,
  tab
}) {
  const [path, setPath] = useState(params?.path || data.path || "financial");
  const P = PATHS[path];
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 18
    }
  }, __t(!tab && /*#__PURE__*/React.createElement(TopBar, {
    onBack: back,
    step: inApp ? undefined : 4,
    total: inApp ? undefined : 4
  })), __t(tab && /*#__PURE__*/React.createElement("div", {
    className: "chips",
    role: "group",
    "aria-label": "Topics"
  }, __t(TOPIC_ORDER.map(id => /*#__PURE__*/React.createElement("button", {
    key: id,
    className: `chip${path === id ? " on" : ""}`,
    "aria-pressed": path === id,
    onClick: () => setPath(id)
  }, __t(PATHS[id].short)))))), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t(P.label)), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t(P.title)), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t(P.lede), __t(isSeeker(data.journey) && !inApp ? " You don't have to believe anything to try it." : ""))), /*#__PURE__*/React.createElement("div", {
    className: "stack"
  }, __t(inPath(path).map(t => /*#__PURE__*/React.createElement("button", {
    key: t.id,
    className: "tcard",
    onClick: () => go("teaching", {
      id: t.id
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "tag"
  }, __t(t.speaks)), /*#__PURE__*/React.createElement("span", {
    className: "ref"
  }, __t(t.passage))), /*#__PURE__*/React.createElement("span", {
    className: "h3"
  }, __t(t.name)), /*#__PURE__*/React.createElement("p", null, __t(t.card)), /*#__PURE__*/React.createElement("span", {
    className: "go"
  }, __t("Read this teaching "), /*#__PURE__*/React.createElement(Icon.next, null)))))), __t(path === "anxiety" && /*#__PURE__*/React.createElement(CareNote, null)), /*#__PURE__*/React.createElement("p", {
    className: "small",
    style: {
      margin: "4px 0 0"
    }
  }, __t("Scripture quotations are from the Berean Standard Bible.")));
}
function Teaching({
  params,
  go,
  back,
  data
}) {
  const t = tById(params.id);
  const list = inPath(t.path);
  const idx = list.findIndex(x => x.id === t.id);
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 20,
      paddingBottom: 170
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    onBack: back,
    right: /*#__PURE__*/React.createElement("span", {
      className: "ref"
    }, __t(idx + 1), __t(" of "), __t(list.length))
  }), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      alignSelf: "flex-start"
    }
  }, __t(t.speaks)), /*#__PURE__*/React.createElement("h2", {
    className: "h2",
    style: {
      fontSize: 28
    }
  }, __t(t.name))), /*#__PURE__*/React.createElement("blockquote", {
    className: "verse"
  }, __t(verseText(pidOf(t), t.key)), /*#__PURE__*/React.createElement("cite", null, __t(t.keyRef), __t(" · BSB"))), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-label"
  }, __t("Where this was said")), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t(t.where))), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-label"
  }, __t("What this means for you")), /*#__PURE__*/React.createElement("p", {
    className: "prose"
  }, __t(t.meaning))), /*#__PURE__*/React.createElement("button", {
    className: "link-row",
    onClick: () => go("passage", {
      id: t.id
    })
  }, /*#__PURE__*/React.createElement("span", {
    className: "stack",
    style: {
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "t"
  }, __t("Read the full passage")), /*#__PURE__*/React.createElement("span", {
    className: "small"
  }, __t(t.passage), __t(" in context"))), /*#__PURE__*/React.createElement(Icon.next, null)), /*#__PURE__*/React.createElement("div", {
    className: "dock"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: () => go("build", {
      id: t.id
    })
  }, __t("Build a habit from this teaching")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-quiet",
    onClick: () => params.first ? go("browse", {
      path: t.path
    }) : back()
  }, __t(params.first ? "See the other teachings" : "Review another teaching"))));
}
function Passage({
  params,
  go,
  back,
  markRung
}) {
  const t = tById(params.id);
  const blocks = (window.PASSAGES || {})[pidOf(t)] || [];
  const hl = params.hl || t.key;
  React.useEffect(() => {
    markRung && !params.hl && markRung("passage");
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    onBack: back
  }), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t("Berean Standard Bible")), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t(t.passage)), /*#__PURE__*/React.createElement("span", {
    className: "small"
  }, __t(params.hl ? "The highlighted verse is today's verse." : `The highlighted verse${t.key.length > 1 ? "s are" : " is"} the heart of “${t.name}.”`))), /*#__PURE__*/React.createElement("div", {
    className: "passage"
  }, __t(blocks.map((b, i) => b.type === "h" ? /*#__PURE__*/React.createElement("h4", {
    key: i
  }, __t(b.text)) : b.type === "gap" ? /*#__PURE__*/React.createElement("p", {
    key: i,
    className: "gap"
  }, __t(b.text)) : /*#__PURE__*/React.createElement("p", {
    key: i
  }, __t(b.segs.map((s, j) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: j
  }, /*#__PURE__*/React.createElement("sup", null, __t(s.v)), __t(hl.includes(s.v) ? /*#__PURE__*/React.createElement("mark", null, __t(s.t)) : s.t), __t(" ")))))))), /*#__PURE__*/React.createElement("p", {
    className: "attribution"
  }, __t("Scripture quotations are from the Berean Standard Bible (BSB), which is in the public domain.")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: () => go("build", {
      id: t.id
    })
  }, __t("Build a habit from this teaching")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-quiet",
    onClick: back
  }, __t("Back")));
}
function Build({
  params,
  back,
  onSave,
  data
}) {
  const t = tById(params.id);
  const [trigger, setTrigger] = useState("");
  const [action, setAction] = useState("");
  const seeker = isSeeker(data.journey);
  const sug = seeker ? [...t.suggest].sort((a, b) => (a[2] ? 1 : 0) - (b[2] ? 1 : 0)) : [...t.suggest].sort((a, b) => (b[2] ? 1 : 0) - (a[2] ? 1 : 0));
  const pick = s => {
    setTrigger(s[0]);
    setAction(s[1]);
  };
  const ready = trigger.trim().length > 2 && action.trim().length > 2;
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 22,
      paddingBottom: 150
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    onBack: back
  }), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t("Build your spiritual habit")), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t("Tie this teaching to a moment already in your day")), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t("Start from a suggestion and make it yours, or write your own. Keep it small enough to do in under a minute."))), /*#__PURE__*/React.createElement("div", {
    className: "card-tint row",
    style: {
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold-ink)"
    }
  }, /*#__PURE__*/React.createElement(Icon.book, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "small",
    style: {
      display: "block"
    }
  }, __t("Inspired by")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700
    }
  }, __t(t.name)), " ", /*#__PURE__*/React.createElement("span", {
    className: "ref"
  }, __t("· "), __t(t.keyRef)))), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-label"
  }, __t("Suggestions")), __t(sug.map(s => /*#__PURE__*/React.createElement("button", {
    key: s[0],
    className: `choice${trigger === s[0] && action === s[1] ? " on" : ""}`,
    onClick: () => pick(s),
    "aria-pressed": trigger === s[0] && action === s[1]
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "s",
    style: {
      display: "block",
      color: "var(--ink)"
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      color: "var(--sage)"
    }
  }, __t("When I")), " ", __t(s[0]), __t(", "), /*#__PURE__*/React.createElement("b", {
    style: {
      color: "var(--sage)"
    }
  }, __t("I will")), " ", __t(s[1])))))), __t(seeker && /*#__PURE__*/React.createElement("span", {
    className: "small"
  }, __t("None of these ask you to believe anything first. Where one speaks to God, say it only if you want to.")))), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "trigger"
  }, __t("The moment")), /*#__PURE__*/React.createElement("div", {
    className: "inputwrap"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pre"
  }, __t("When I")), /*#__PURE__*/React.createElement("textarea", {
    id: "trigger",
    rows: 2,
    value: trigger,
    onChange: e => setTrigger(e.target.value),
    placeholder: t.suggest[0][0]
  }))), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "action"
  }, __t("The practice")), /*#__PURE__*/React.createElement("div", {
    className: "inputwrap"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pre"
  }, __t("I will")), /*#__PURE__*/React.createElement("textarea", {
    id: "action",
    rows: 3,
    value: action,
    onChange: e => setAction(e.target.value),
    placeholder: t.suggest[0][1]
  })), /*#__PURE__*/React.createElement("span", {
    className: "small"
  }, __t(PII_HINT))), /*#__PURE__*/React.createElement("div", {
    className: "dock"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    disabled: !ready,
    onClick: () => onSave({
      teachingId: t.id,
      trigger: trigger.trim(),
      action: action.trim()
    })
  }, __t("Save and set a reminder"))));
}
function Remind({
  params,
  data,
  update,
  back,
  finish
}) {
  const h = data.habits.find(x => x.id === params.habitId);
  const [platform, setPlatform] = useState(() => /android/i.test(navigator.userAgent) ? "android" : "ios");
  const existing = h?.reminders || [];
  const [times, setTimes] = useState(existing.length ? existing.filter(r => r.type === "time").map(r => r.time) : ["7:00 AM"]);
  const [moments, setMoments] = useState(existing.filter(r => r.type === "moment").map(r => r.id));
  const [customTime, setCustomTime] = useState("");
  if (!h) return null;
  const MAX = 3;
  const shown = moments.filter(id => momentById(id)?.platforms.includes(platform));
  const total = times.length + shown.length;
  const full = total >= MAX;
  const options = ["7:00 AM", "12:00 PM", "5:30 PM", "9:00 PM"];
  const allTimes = [...options, ...times.filter(t => !options.includes(t))];
  const toggleTime = t => setTimes(ts => ts.includes(t) ? ts.filter(x => x !== t) : full ? ts : [...ts, t]);
  const addCustom = () => {
    if (!customTime) return;
    const t = to12(customTime);
    if (!times.includes(t) && !full) setTimes(ts => [...ts, t]);
    setCustomTime("");
  };
  const toggleMoment = id => setMoments(ms => ms.includes(id) ? ms.filter(x => x !== id) : full ? ms : [...ms, id]);
  const available = MOMENTS.filter(m => m.platforms.includes(platform)).map(m => ({
    m,
    fit: fitScore(m, h)
  })).sort((a, b) => (b.fit > 0) - (a.fit > 0));
  const reminders = [...times.map(t => ({
    type: "time",
    time: t
  })), ...shown.map(id => ({
    type: "moment",
    id
  }))];
  const save = skip => {
    update(d => ({
      ...d,
      habits: d.habits.map(x => x.id === h.id ? {
        ...x,
        reminders: skip ? [] : reminders
      } : x)
    }));
    finish(h.id, params.edit, !skip && times.length > 0);
  };
  const onBack = () => {
    if (!params.edit) update(d => ({
      ...d,
      habits: d.habits.filter(x => x.id !== h.id).map(x => x.id === params.replaced ? {
        ...x,
        paused: false,
        pausedOn: null
      } : x)
    }));
    back();
  };
  const first = reminders[0];
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 20,
      paddingBottom: 170
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t("Reminders")), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t("When should we interrupt your day?")), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t("Choose up to three. Each reminder shows your habit, right when it matters."))), /*#__PURE__*/React.createElement("div", {
    className: "card-tint"
  }, /*#__PURE__*/React.createElement(HabitLines, {
    h: h
  })), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-label"
  }, __t("At set times")), /*#__PURE__*/React.createElement("span", {
    className: "count",
    "aria-live": "polite"
  }, __t(total), __t(" of "), __t(MAX), __t(" chosen"))), /*#__PURE__*/React.createElement("div", {
    className: "chips"
  }, __t(allTimes.map(o => /*#__PURE__*/React.createElement("button", {
    key: o,
    className: `chip${times.includes(o) ? " on" : ""}`,
    "aria-pressed": times.includes(o),
    disabled: full && !times.includes(o),
    onClick: () => toggleTime(o)
  }, __t(times.includes(o) ? "✓ " : ""), __t(o))))), /*#__PURE__*/React.createElement("div", {
    className: "timeadd"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "custom-time",
    className: "small",
    style: {
      fontWeight: 700,
      color: "var(--ink-2)"
    }
  }, __t("Another time")), /*#__PURE__*/React.createElement("input", {
    id: "custom-time",
    type: "time",
    value: customTime,
    onChange: e => setCustomTime(e.target.value)
  }), /*#__PURE__*/React.createElement("button", {
    className: "chip",
    disabled: !customTime || full,
    onClick: addCustom
  }, __t("Add")))), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      justifyContent: "space-between",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-label"
  }, __t("At moments in your day")), /*#__PURE__*/React.createElement("span", {
    className: "seg",
    role: "group",
    "aria-label": "Preview as"
  }, __t([["ios", "iPhone"], ["android", "Android"]].map(([id, l]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    className: platform === id ? "on" : "",
    "aria-pressed": platform === id,
    onClick: () => setPlatform(id)
  }, __t(l)))))), __t(available.map(({
    m,
    fit
  }) => {
    const on = moments.includes(m.id);
    return /*#__PURE__*/React.createElement("div", {
      key: m.id,
      className: `moment${on ? " on" : ""}`
    }, /*#__PURE__*/React.createElement("button", {
      className: `choice multi${on ? " on" : ""}`,
      "aria-pressed": on,
      disabled: full && !on,
      onClick: () => toggleMoment(m.id)
    }, /*#__PURE__*/React.createElement("span", {
      className: "dot"
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "t",
      style: {
        display: "block"
      }
    }, __t(m.label)), /*#__PURE__*/React.createElement("span", {
      className: "s"
    }, __t(m.desc))), __t(fit > 0 && /*#__PURE__*/React.createElement("span", {
      className: "fit"
    }, __t("Fits your habit")))), __t(on && /*#__PURE__*/React.createElement("div", {
      className: "config"
    }, /*#__PURE__*/React.createElement("div", {
      className: "perm"
    }, /*#__PURE__*/React.createElement(Icon.check, null), /*#__PURE__*/React.createElement("span", null, __t(m.perm))))));
  })), /*#__PURE__*/React.createElement("p", {
    className: "small",
    style: {
      margin: 0
    }
  }, __t("Beta note: reminders at moments in your day need the mobile app. Reminders at set times arrive as notifications once you turn them on below."))), /*#__PURE__*/React.createElement(PushPanel, {
    where: "remind"
  }), __t(first && /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-label"
  }, __t("What you'll see")), /*#__PURE__*/React.createElement("div", {
    className: "notif"
  }, /*#__PURE__*/React.createElement("div", {
    className: "app"
  }, /*#__PURE__*/React.createElement(Icon.path, {
    size: 22
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 14
    }
  }, __t("Your practice "), /*#__PURE__*/React.createElement("span", {
    className: "small",
    style: {
      fontWeight: 400
    }
  }, __t("· "), __t(first.type === "time" ? first.time : momentById(first.id).label))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: "var(--ink-2)"
    }
  }, __t(habitStatement(h))))))), /*#__PURE__*/React.createElement("div", {
    className: "dock"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    disabled: total === 0,
    onClick: () => save(false)
  }, __t(total > 1 ? "Save reminders" : "Save reminder")), __t(!params.edit && /*#__PURE__*/React.createElement("button", {
    className: "btn btn-text",
    onClick: () => save(true)
  }, __t("Skip for now")))));
}
function Commit({
  params,
  data,
  done
}) {
  const h = data.habits.find(x => x.id === params.habitId);
  const t = tById(h.teachingId);
  const line = data.journey === "returning" ? "No catching up required. This is a fine place to start again." : isSeeker(data.journey) ? "Treat it as an experiment: one small practice, two weeks, and your own honest read on whether anything shifts." : "Two weeks of one small practice, with Jesus' words in front of you each morning.";
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 20,
      paddingTop: 40,
      paddingBottom: 130
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "welcome-mark"
  }, /*#__PURE__*/React.createElement(Icon.check, null)), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("h1", {
    className: "h1"
  }, __t("Your 14 days start now.")), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t(line))), /*#__PURE__*/React.createElement("div", {
    className: "card stack",
    style: {
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-label"
  }, __t("Your practice")), /*#__PURE__*/React.createElement(HabitLines, {
    h: h
  }), /*#__PURE__*/React.createElement("span", {
    className: "ref"
  }, __t(t.name), __t(" · "), __t(t.keyRef))), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-label"
  }, __t("What to expect")), /*#__PURE__*/React.createElement("ul", {
    className: "plain-list"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "n"
  }, __t("1")), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, __t("Each morning:")), __t(" one line of Jesus' words, chosen to go with your habit."))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "n"
  }, __t("2")), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, __t("Each evening:")), __t(" two taps. Did you do it, and did it help?"))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "n"
  }, __t("7")), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, __t("After a week:")), __t(" a short look back, compared with your starting line."))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "n"
  }, __t("14")), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, __t("After two:")), __t(" you decide whether to keep going, change it, or stop."))))), /*#__PURE__*/React.createElement("div", {
    className: "dock"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: done
  }, __t("Go to today"))));
}

/* ─────────── DAILY CHECK-IN ─────────── */
function CheckIn({
  habit,
  onSave,
  onClose
}) {
  const [did, setDid] = useState(null);
  const [step, setStep] = useState(0);
  const [meaningful, setMeaningful] = useState(null);
  const [note, setNote] = useState("");
  return /*#__PURE__*/React.createElement("div", {
    className: "overlay",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "sheet stack",
    style: {
      gap: 18
    },
    onClick: e => e.stopPropagation(),
    role: "dialog",
    "aria-label": "Daily check-in"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grabber"
  }), /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "h3"
  }, __t("Daily check-in")), /*#__PURE__*/React.createElement("div", {
    className: "steps",
    style: {
      maxWidth: 80
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "on"
  }), /*#__PURE__*/React.createElement("i", {
    className: step ? "on" : ""
  }))), /*#__PURE__*/React.createElement("div", {
    className: "card-tint"
  }, /*#__PURE__*/React.createElement(HabitLines, {
    h: habit
  })), __t(step === 0 && /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "prose",
    style: {
      fontFamily: "var(--serif)"
    }
  }, __t("Did you do this today?")), /*#__PURE__*/React.createElement(Choice, {
    title: "Yes, I did",
    on: did === true,
    onClick: () => setDid(true)
  }), /*#__PURE__*/React.createElement(Choice, {
    title: "Not today",
    on: did === false,
    onClick: () => setDid(false)
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    disabled: did === null,
    onClick: () => setStep(1)
  }, __t("Next")))), __t(step === 1 && /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 12
    }
  }, __t(did ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
    className: "prose",
    style: {
      fontFamily: "var(--serif)"
    }
  }, __t("Did this help in any way?")), /*#__PURE__*/React.createElement(Choice, {
    title: "Yes",
    on: meaningful === true,
    onClick: () => setMeaningful(true)
  }), /*#__PURE__*/React.createElement(Choice, {
    title: "Not yet",
    on: meaningful === false,
    onClick: () => setMeaningful(false)
  })) : /*#__PURE__*/React.createElement("p", {
    className: "prose",
    style: {
      fontFamily: "var(--serif)"
    }
  }, __t("That's okay. Tomorrow is a fresh start, and the habit will be there."))), /*#__PURE__*/React.createElement("label", {
    className: "small",
    htmlFor: "note",
    style: {
      fontWeight: 700,
      color: "var(--ink-2)"
    }
  }, __t("What did you notice today? (optional)")), /*#__PURE__*/React.createElement("textarea", {
    id: "note",
    className: "textarea",
    rows: 3,
    value: note,
    onChange: e => setNote(e.target.value),
    placeholder: "One sentence is plenty."
  }), /*#__PURE__*/React.createElement("span", {
    className: "small"
  }, __t(PII_HINT)), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    disabled: did && meaningful === null,
    onClick: () => onSave({
      did,
      meaningful: did ? meaningful : null,
      note: note.trim()
    })
  }, __t("Save check-in")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-text",
    onClick: () => setStep(0)
  }, __t("Back"))))));
}

/* ─────────── WEEKLY REFLECTION ─────────── */
function Deltas({
  rows
}) {
  return /*#__PURE__*/React.createElement("div", null, __t(rows.map(([label, a, b]) => /*#__PURE__*/React.createElement("div", {
    className: "delta",
    key: label
  }, /*#__PURE__*/React.createElement("span", null, __t(label)), /*#__PURE__*/React.createElement("b", null, __t(a), __t(" → "), __t(b))))));
}
function Weekly({
  data,
  back,
  onSave
}) {
  const act = activeHabits(data);
  const topics = [...new Set(act.map(topicOf))].filter(tp => tp !== "explore");
  const [step, setStep] = useState(1);
  const [a, setA] = useState({
    consistency: null,
    focus: {},
    inner: null,
    others: null,
    spirit: null,
    curiosity: null
  });
  const days = weekDays(new Date().getDay() === 0 ? -1 : 0);
  const doneBy = h => new Set(data.checkins.filter(c => c.did && c.habitId === h.id).map(c => c.date));
  const countBy = h => {
    const s = doneBy(h);
    return days.filter(d => s.has(dkey(d))).length;
  };
  const anySet = new Set(data.checkins.filter(c => c.did && act.some(h => h.id === c.habitId)).map(c => c.date));
  const practiced = days.filter(d => anySet.has(dkey(d))).length;
  const setv = (k, v) => setA(s => ({
    ...s,
    [k]: v
  }));
  const setFocus = (tp, v) => setA(s => ({
    ...s,
    focus: {
      ...s.focus,
      [tp]: v
    }
  }));
  const nextOk = {
    1: a.consistency,
    2: topics.every(tp => a.focus[tp]) && a.inner,
    3: a.others,
    4: a.spirit,
    5: a.curiosity
  }[step];
  if (step === 6) {
    const label = {
      positive: "More positive",
      same: "About the same",
      challenged: "More challenged"
    }[a.others];
    const spirit = {
      not: "Not really",
      maybe: "Maybe",
      definitely: "Definitely"
    }[a.spirit];
    const rows = deltaRows(data.baseline, a, topics);
    const message = practiced >= 4 ? `${practiced} days this week you stopped and practiced something Jesus taught. Whether it's working is yours to judge. The numbers here are just what you told us.` : practiced === 0 ? "Some weeks are just hard. Jesus said each day has enough trouble of its own. Next week starts fresh, and the practice will be there." : `Some weeks are just hard, and showing up ${practiced === 1 ? "once" : practiced + " times"} still counts. Jesus said each day has enough trouble of its own. Next week starts fresh.`;
    return /*#__PURE__*/React.createElement("div", {
      className: "screen stack",
      style: {
        gap: 18,
        paddingBottom: 150
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "stack",
      style: {
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "eyebrow"
    }, __t("Weekly reflection")), /*#__PURE__*/React.createElement("h2", {
      className: "h2"
    }, __t("Week of "), __t(fmtShort(days[0])))), __t(a.inner === 1 && /*#__PURE__*/React.createElement(HardWeek, null)), /*#__PURE__*/React.createElement("div", {
      className: "card stack",
      style: {
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("p", {
      className: "section-label"
    }, __t("Since your starting line")), __t(rows.length ? /*#__PURE__*/React.createElement(Deltas, {
      rows: rows
    }) : /*#__PURE__*/React.createElement("p", {
      className: "small"
    }, __t("You skipped the snapshot at the start, so this week becomes your starting line."))), /*#__PURE__*/React.createElement("div", {
      className: "stack",
      style: {
        gap: 4,
        marginTop: 8
      }
    }, __t(act.map(h => /*#__PURE__*/React.createElement("p", {
      key: h.id,
      className: "note-q",
      style: {
        fontSize: 15
      }
    }, __t(PATHS[topicOf(h)].label), __t(": practiced "), __t(countBy(h)), __t(" of 7 days"))))), /*#__PURE__*/React.createElement("span", {
      className: "small",
      style: {
        marginTop: 4
      }
    }, __t("No judgment here. Just noticing."))), /*#__PURE__*/React.createElement("div", {
      className: "stat-row"
    }, /*#__PURE__*/React.createElement("div", {
      className: "stat"
    }, /*#__PURE__*/React.createElement("b", null, __t(a.inner), __t("/5")), /*#__PURE__*/React.createElement("span", null, __t("Inner life"))), /*#__PURE__*/React.createElement("div", {
      className: "stat"
    }, /*#__PURE__*/React.createElement("b", {
      style: {
        fontSize: 16
      }
    }, __t(label)), /*#__PURE__*/React.createElement("span", null, __t("With others"))), /*#__PURE__*/React.createElement("div", {
      className: "stat"
    }, /*#__PURE__*/React.createElement("b", {
      style: {
        fontSize: 16
      }
    }, __t(spirit)), /*#__PURE__*/React.createElement("span", null, __t("Something beyond yourself")))), /*#__PURE__*/React.createElement("div", {
      className: "card-tint stack",
      style: {
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("p", {
      className: "section-label",
      style: {
        color: "var(--gold-ink)"
      }
    }, __t("A reflection for you")), /*#__PURE__*/React.createElement("p", {
      className: "prose",
      style: {
        fontFamily: "var(--serif)",
        fontStyle: "italic"
      }
    }, __t(message)), /*#__PURE__*/React.createElement("span", {
      className: "small"
    }, __t("Beta note: this message is a template. A later version will write it from your check-ins."))), /*#__PURE__*/React.createElement("div", {
      className: "dock"
    }, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: () => onSave({
        ...a,
        practiced
      })
    }, __t("Save and return to today"))));
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 18,
      paddingBottom: 150
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    onBack: step === 1 ? back : () => setStep(step - 1),
    step: step,
    total: 5
  }), __t(step === 1 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t("Weekly reflection")), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t("How was your practice this week?")), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t(act.length > 1 ? "Taking your practices together. No right or wrong." : "No right or wrong. Just a look back."))), __t(act.map(h => /*#__PURE__*/React.createElement("div", {
    key: h.id,
    className: "card-tint stack",
    style: {
      gap: 12
    }
  }, __t(act.length > 1 && /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      alignSelf: "flex-start"
    }
  }, __t(PATHS[topicOf(h)].label))), /*#__PURE__*/React.createElement(HabitLines, {
    h: h
  }), /*#__PURE__*/React.createElement(WeekDots, {
    days: days,
    doneSet: doneBy(h)
  })))), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Choice, {
    title: "Consistent",
    sub: "I'm building a rhythm",
    on: a.consistency === "consistent",
    onClick: () => setv("consistency", "consistent")
  }), /*#__PURE__*/React.createElement(Choice, {
    title: "Patchy",
    sub: "Life got in the way",
    on: a.consistency === "patchy",
    onClick: () => setv("consistency", "patchy")
  }), /*#__PURE__*/React.createElement(Choice, {
    title: "Barely",
    sub: "It was a hard week",
    on: a.consistency === "barely",
    onClick: () => setv("consistency", "barely")
  })))), __t(step === 2 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t("Weekly reflection")), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t("How did it go this week?")), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t("This is a no-judgment zone. Same questions as your starting line."))), __t(topics.map((tp, i) => /*#__PURE__*/React.createElement("div", {
    key: tp,
    className: "stack",
    style: {
      gap: 10,
      borderTop: i ? "1px solid var(--line)" : "none",
      paddingTop: i ? 18 : 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "h3"
  }, __t(FOCUS[tp].q)), /*#__PURE__*/React.createElement(Scale, {
    name: FOCUS[tp].short,
    value: a.focus[tp],
    onChange: v => setFocus(tp, v),
    labels: FOCUS[tp].labels
  })))), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10,
      borderTop: topics.length ? "1px solid var(--line)" : "none",
      paddingTop: topics.length ? 18 : 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "h3"
  }, __t("Your mood, inner peace, and clarity this week")), /*#__PURE__*/React.createElement(Scale, {
    name: "Inner life",
    value: a.inner,
    onChange: v => setv("inner", v),
    labels: SCALES.inner.labels
  })))), __t(step === 3 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t("Weekly reflection")), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t("And beyond your practice?")), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t("How you've been with the people around you."))), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Choice, {
    title: "More positive",
    on: a.others === "positive",
    onClick: () => setv("others", "positive")
  }), /*#__PURE__*/React.createElement(Choice, {
    title: "About the same",
    on: a.others === "same",
    onClick: () => setv("others", "same")
  }), /*#__PURE__*/React.createElement(Choice, {
    title: "More challenged",
    on: a.others === "challenged",
    onClick: () => setv("others", "challenged")
  })))), __t(step === 4 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t("Weekly reflection")), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t("One more thing."))), /*#__PURE__*/React.createElement("blockquote", {
    className: "verse",
    style: {
      fontSize: 20
    }
  }, __t("Did you have moments this week where you felt less alone, or sensed something beyond yourself?")), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Choice, {
    title: "Not really",
    on: a.spirit === "not",
    onClick: () => setv("spirit", "not")
  }), /*#__PURE__*/React.createElement(Choice, {
    title: "Maybe",
    on: a.spirit === "maybe",
    onClick: () => setv("spirit", "maybe")
  }), /*#__PURE__*/React.createElement(Choice, {
    title: "Definitely",
    on: a.spirit === "definitely",
    onClick: () => setv("spirit", "definitely")
  })))), __t(step === 5 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t("Weekly reflection")), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t("And last.")), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t("Honest answers only. “Less than before” is a fine answer."))), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "h3"
  }, __t(SCALES.curiosity.q)), /*#__PURE__*/React.createElement(Scale, {
    name: "Curiosity",
    value: a.curiosity,
    onChange: v => setv("curiosity", v),
    labels: SCALES.curiosity.labels
  })))), /*#__PURE__*/React.createElement("div", {
    className: "dock"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    disabled: !nextOk,
    onClick: () => setStep(step + 1)
  }, __t(step === 5 ? "See your reflection" : "Next"))));
}

/* ─────────── TODAY ─────────── */
function VerseCard({
  data,
  go,
  toggleSave
}) {
  const v = todaysVerse(data);
  const saved = data.saved.includes(v.id);
  return /*#__PURE__*/React.createElement("div", {
    className: "card-gold stack",
    style: {
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-label",
    style: {
      color: "var(--gold-ink)"
    }
  }, __t(v.multi ? `Today's verse · ${PATHS[v.topic].label}` : "Today's verse · from your teaching")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--serif)",
      fontStyle: "italic",
      fontSize: 20,
      lineHeight: 1.5,
      margin: 0
    }
  }, __t(v.text)), /*#__PURE__*/React.createElement("span", {
    className: "ref",
    style: {
      color: "var(--gold-ink)"
    }
  }, __t("Jesus, in "), __t(v.ref), __t(" · BSB")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 15
    }
  }, /*#__PURE__*/React.createElement("b", null, __t("Carry this today:")), " ", __t(v.carry)), /*#__PURE__*/React.createElement("div", {
    className: "chips"
  }, /*#__PURE__*/React.createElement("button", {
    className: "chip",
    onClick: () => go("passage", {
      id: v.tid,
      hl: v.verses
    })
  }, __t("Read it in context")), /*#__PURE__*/React.createElement("button", {
    className: `chip${saved ? " on" : ""}`,
    "aria-pressed": saved,
    onClick: () => toggleSave(v.id)
  }, __t(saved ? "Remove from Favorites" : "Save as Favorite"))));
}
function Ladder({
  data,
  go,
  markRung,
  day
}) {
  const act = activeHabits(data);
  const t = tById(act[0].teachingId);
  const [open, setOpen] = useState(false);
  const seeker = isSeeker(data.journey);
  const hasExplore = act.some(h => topicOf(h) === "explore");
  const rungs = [{
    id: "passage",
    t: "Read the full passage",
    s: `${t.passage}, where your habit comes from`,
    at: 1,
    act: () => go("passage", {
      id: t.id
    })
  }, {
    id: "prayer",
    t: "Try it as one sentence of prayer",
    s: "Optional. The same idea, said to God instead of to yourself.",
    at: seeker ? 4 : 1,
    act: () => {
      setOpen(o => !o);
      markRung("prayer");
    }
  }, hasExplore ? {
    id: "other",
    t: "Bring it to something practical",
    s: "Money, relationships, anxiety, or purpose",
    at: 8,
    act: () => {
      markRung("other");
      go("topics");
    }
  } : {
    id: "other",
    t: "Meet the person behind the teaching",
    s: "Six short teachings on who Jesus is",
    at: 8,
    act: () => {
      markRung("other");
      go("browse", {
        path: "explore"
      });
    }
  }, {
    id: "gospel",
    t: "Read one whole account of his life",
    s: "Mark is the shortest of the four. About an hour and a half.",
    at: 15,
    href: "https://www.bible.com/bible/3034/MRK.1.BSB"
  }, {
    id: "people",
    t: "Practice with someone",
    s: "Invite a friend, or find people nearby. Not built yet.",
    at: 999
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "card stack",
    style: {
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-label"
  }, __t("Going further, when you want to")), /*#__PURE__*/React.createElement("div", {
    className: "ladder"
  }, __t(rungs.map((r, i) => {
    const locked = day < r.at;
    const done = data.rungs.includes(r.id);
    const inner = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      className: "mark"
    }, __t(done ? /*#__PURE__*/React.createElement(Icon.check, null) : i + 1)), /*#__PURE__*/React.createElement("span", {
      style: {
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "t"
    }, __t(r.t)), /*#__PURE__*/React.createElement("span", {
      className: "s"
    }, __t(locked ? r.at > 100 ? r.s : `Opens around day ${r.at}` : r.s)), __t(r.id === "prayer" && open && !locked && /*#__PURE__*/React.createElement("span", {
      className: "s",
      style: {
        fontFamily: "var(--serif)",
        fontStyle: "italic",
        color: "var(--ink)",
        marginTop: 8,
        fontSize: 16
      }
    }, __t("“"), __t(PRAYER[t.path]), __t("”"), /*#__PURE__*/React.createElement("span", {
      className: "small",
      style: {
        display: "block",
        fontStyle: "normal",
        fontFamily: "var(--sans)",
        marginTop: 6
      }
    }, __t("Not sure anyone is listening? That's an honest place to say it from."))))));
    if (locked) return /*#__PURE__*/React.createElement("div", {
      key: r.id,
      className: "rung locked"
    }, __t(inner));
    if (r.href) return /*#__PURE__*/React.createElement("a", {
      key: r.id,
      className: `rung${done ? " done" : ""}`,
      href: r.href,
      target: "_blank",
      rel: "noopener",
      onClick: () => markRung(r.id)
    }, __t(inner));
    return /*#__PURE__*/React.createElement("button", {
      key: r.id,
      className: `rung${done ? " done" : ""}`,
      onClick: r.act
    }, __t(inner));
  }))), /*#__PURE__*/React.createElement("span", {
    className: "small"
  }, __t("Nothing here unlocks by believing. It opens with time, and only if you tap it.")));
}
function Today({
  data,
  openCheckIn,
  go,
  toggleSave,
  markRung,
  setTab,
  pause,
  startLater,
  removeLater
}) {
  const today = dkey(new Date());
  const day = dayNumber(data);
  const days = weekDays(0);
  const act = activeHabits(data);
  const firstDay = day === 1 && data.checkins.length === 0;
  const thisWeek = new Set(weekDays(0).map(dkey));
  const reflectedThisWeek = data.reflections.some(r => thisWeek.has(r.date));
  const weeklyDue = day >= 7 && !reflectedThisWeek;
  const primaryPath = topicOf(act[0]);
  const hasExplore = act.some(h => topicOf(h) === "explore");
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t("The Way")), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t(day <= 14 ? `Day ${day} of 14` : `Day ${day}`)), __t(day <= 14 && /*#__PURE__*/React.createElement("div", {
    className: "track",
    "aria-hidden": "true"
  }, __t(Array.from({
    length: 14
  }).map((_, i) => /*#__PURE__*/React.createElement("i", {
    key: i,
    className: i + 1 < day ? "on" : i + 1 === day ? "now" : ""
  })))))), __t(firstDay && /*#__PURE__*/React.createElement("div", {
    className: "card-tint stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "h3"
  }, __t("Your first day")), /*#__PURE__*/React.createElement("p", {
    className: "lede",
    style: {
      fontSize: 15
    }
  }, __t("Read the teaching. Practice your habit today. At the end of the day, tap “Check in today” to record how it went.")))), __t(day >= 15 && /*#__PURE__*/React.createElement("div", {
    className: "card-tint stack",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "h3"
  }, __t("Two weeks in. What did you find?")), /*#__PURE__*/React.createElement("p", {
    className: "lede",
    style: {
      fontSize: 15
    }
  }, __t("The experiment was yours to judge. Look at what moved, then choose what's next.")), /*#__PURE__*/React.createElement("div", {
    className: "chips"
  }, /*#__PURE__*/React.createElement("button", {
    className: "chip",
    onClick: () => setTab("progress")
  }, __t("See what moved")), /*#__PURE__*/React.createElement("button", {
    className: "chip",
    onClick: () => go("browse", {
      path: primaryPath
    })
  }, __t("Try a different teaching")), /*#__PURE__*/React.createElement("button", {
    className: "chip",
    onClick: () => hasExplore ? go("topics") : go("browse", {
      path: "explore"
    })
  }, __t(hasExplore ? "Try another topic" : "Explore who Jesus is"))))), /*#__PURE__*/React.createElement(VerseCard, {
    data: data,
    go: go,
    toggleSave: toggleSave
  }), __t(act.map(h => {
    const t = tById(h.teachingId);
    const ci = data.checkins.find(c => c.habitId === h.id && c.date === today);
    return /*#__PURE__*/React.createElement("div", {
      key: h.id,
      className: "card stack",
      style: {
        gap: 14,
        boxShadow: "var(--shadow)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "tag"
    }, __t(PATHS[t.path].label)), /*#__PURE__*/React.createElement("span", {
      className: "row",
      style: {
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "chip row",
      style: {
        gap: 4,
        padding: "5px 10px",
        fontSize: 13
      },
      onClick: () => go("remind", {
        habitId: h.id,
        edit: true
      })
    }, /*#__PURE__*/React.createElement(Icon.bell, null), __t(h.reminders?.length ? `${h.reminders.length} reminder${h.reminders.length > 1 ? "s" : ""}` : "Add reminders")), __t(act.length > 1 && /*#__PURE__*/React.createElement("button", {
      className: "chip",
      style: {
        padding: "5px 10px",
        fontSize: 13
      },
      onClick: () => pause(h)
    }, __t("Pause"))))), /*#__PURE__*/React.createElement(HabitLines, {
      h: h
    }), /*#__PURE__*/React.createElement("button", {
      className: "link-row",
      style: {
        padding: 12
      },
      onClick: () => go("teaching", {
        id: t.id
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "small",
      style: {
        display: "block"
      }
    }, __t("From the teaching")), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 700,
        color: "var(--sage-ink)",
        fontSize: 15
      }
    }, __t(t.name))), /*#__PURE__*/React.createElement(Icon.next, null)), /*#__PURE__*/React.createElement(WeekDots, {
      days: days,
      doneSet: new Set(data.checkins.filter(c => c.did && c.habitId === h.id).map(c => c.date)),
      markToday: true
    }), __t(ci ? /*#__PURE__*/React.createElement("span", {
      className: "done-pill",
      style: {
        alignSelf: "flex-start"
      }
    }, /*#__PURE__*/React.createElement(Icon.check, null), __t("Checked in today"), __t(ci.did ? ci.meaningful ? " · it helped" : "" : " · not today")) : /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: () => openCheckIn(h)
    }, __t("Check in today"))));
  })), __t(data.later.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "card stack",
    style: {
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-label"
  }, __t("Saved for later")), __t(data.later.map((l, i) => /*#__PURE__*/React.createElement("div", {
    key: l.id,
    className: "stack",
    style: {
      gap: 10,
      padding: "12px 0",
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "small"
  }, __t(PATHS[tById(l.teachingId).path].label), __t(" · "), __t(tById(l.teachingId).name)), /*#__PURE__*/React.createElement(HabitLines, {
    h: l
  }), /*#__PURE__*/React.createElement("div", {
    className: "chips"
  }, /*#__PURE__*/React.createElement("button", {
    className: "chip",
    onClick: () => startLater(l)
  }, __t("Start this practice")), /*#__PURE__*/React.createElement("button", {
    className: "chip",
    onClick: () => removeLater(l.id)
  }, __t("Remove")))))))), /*#__PURE__*/React.createElement("button", {
    className: "link-row",
    style: weeklyDue ? {
      background: "var(--gold-50)"
    } : undefined,
    onClick: () => go("weekly")
  }, /*#__PURE__*/React.createElement("span", {
    className: "stack",
    style: {
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "t"
  }, __t(weeklyDue ? "Your weekly reflection is ready" : "Weekly reflection")), /*#__PURE__*/React.createElement("span", {
    className: "small"
  }, __t(weeklyDue ? "A few minutes to compare this week with your starting line." : reflectedThisWeek ? "Done for this week. You can take another look any time." : "Opens after your first week. You can preview it now."))), /*#__PURE__*/React.createElement(Icon.next, null)), __t(!hasExplore && data.saved.length >= 3 && !data.rungs.includes("other") && /*#__PURE__*/React.createElement("div", {
    className: "card stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "h3"
  }, __t("You've saved "), __t(data.saved.length), __t(" of his sayings as favorites.")), /*#__PURE__*/React.createElement("p", {
    className: "lede",
    style: {
      fontSize: 15
    }
  }, __t("Curious about the person who said them? There are six short teachings on what he was like.")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-quiet",
    onClick: () => {
      markRung("other");
      go("browse", {
        path: "explore"
      });
    }
  }, __t("Explore who Jesus is")))), /*#__PURE__*/React.createElement(Ladder, {
    data: data,
    go: go,
    markRung: markRung,
    day: day
  }), /*#__PURE__*/React.createElement("button", {
    className: "add-row",
    onClick: () => go("topics")
  }, /*#__PURE__*/React.createElement("span", {
    className: "plus"
  }, __t("+")), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      display: "block"
    }
  }, __t("Add another practice")), /*#__PURE__*/React.createElement("span", {
    className: "small"
  }, __t(act.length >= 2 ? "You have two going. One or two at a time works best." : "Same topic or a new one. One or two at a time works best.")))));
}
function Progress({
  data,
  resume
}) {
  const act = activeHabits(data);
  const paused = data.habits.filter(h => h.paused);
  const topics = [...new Set(data.habits.map(topicOf))].filter(tp => tp !== "explore");
  const lastWeek = weekDays(-1),
    thisWeek = weekDays(0);
  const doneSet = new Set(data.checkins.filter(c => c.did).map(c => c.date));
  const startKey = data.start || "0000";
  const elapsed = [...lastWeek, ...thisWeek].filter(d => !isFuture(d) && dkey(d) >= startKey);
  const practiced = elapsed.filter(d => doneSet.has(dkey(d))).length;
  const helped = data.checkins.filter(c => c.meaningful).length;
  const notes = data.checkins.filter(c => c.note).slice(-3).reverse();
  const refl = data.reflections.slice(-6);
  const latest = refl[refl.length - 1];
  const rows = deltaRows(data.baseline, latest, topics);
  const doneBy = h => new Set(data.checkins.filter(c => c.did && c.habitId === h.id).map(c => c.date));
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t("Your progress")), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t("What's moved"))), /*#__PURE__*/React.createElement("div", {
    className: "card stack",
    style: {
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-label"
  }, __t("Starting line → latest reflection")), __t(latest && rows.length ? /*#__PURE__*/React.createElement(Deltas, {
    rows: rows
  }) : /*#__PURE__*/React.createElement("p", {
    className: "small"
  }, __t(data.baseline ? "Your first weekly reflection will fill this in." : "No starting snapshot was taken. Your first weekly reflection becomes the starting line."))), /*#__PURE__*/React.createElement("span", {
    className: "small"
  }, __t("Each is scored 1 to 5, and every score is shown in the same color. This is a record of what you said, not a grade."))), /*#__PURE__*/React.createElement("div", {
    className: "stat-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("b", null, __t(practiced), __t("/"), __t(elapsed.length || 1)), /*#__PURE__*/React.createElement("span", null, __t("Days you practiced"))), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("b", null, __t(helped)), /*#__PURE__*/React.createElement("span", null, __t("Times it helped"))), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("b", null, __t(data.saved.length)), /*#__PURE__*/React.createElement("span", null, __t("Favorite verses")))), __t(act.map(h => /*#__PURE__*/React.createElement("div", {
    key: h.id,
    className: "card stack",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      alignSelf: "flex-start"
    }
  }, __t(PATHS[topicOf(h)].label)), /*#__PURE__*/React.createElement("span", {
    className: "small",
    style: {
      color: "var(--ink-2)"
    }
  }, __t("When I "), __t(h.trigger), __t("…")), /*#__PURE__*/React.createElement("p", {
    className: "section-label"
  }, __t("Last week")), /*#__PURE__*/React.createElement(WeekDots, {
    days: lastWeek,
    doneSet: doneBy(h)
  }), /*#__PURE__*/React.createElement("p", {
    className: "section-label",
    style: {
      marginTop: 4
    }
  }, __t("This week")), /*#__PURE__*/React.createElement(WeekDots, {
    days: thisWeek,
    doneSet: doneBy(h),
    markToday: true
  })))), /*#__PURE__*/React.createElement("div", {
    className: "card stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-label"
  }, __t("Inner life, week by week")), __t(refl.length === 0 ? /*#__PURE__*/React.createElement("p", {
    className: "small"
  }, __t("Your first weekly reflection will start this chart.")) : /*#__PURE__*/React.createElement("div", {
    className: "bars",
    role: "img",
    "aria-label": "Inner life score for each weekly reflection, out of 5"
  }, __t(refl.map(r => /*#__PURE__*/React.createElement("div", {
    className: "bar",
    key: r.id
  }, /*#__PURE__*/React.createElement("b", null, __t(r.inner)), /*#__PURE__*/React.createElement("i", {
    style: {
      height: `${r.inner / 5 * 80}%`
    }
  }), /*#__PURE__*/React.createElement("span", null, __t(fmtShort(new Date(r.date + "T12:00")))))))))), __t(data.saved.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-label"
  }, __t("Favorite verses")), __t(data.saved.map(id => {
    const [pid, vs] = id.split(":");
    return /*#__PURE__*/React.createElement("p", {
      key: id,
      className: "note-q"
    }, __t(verseText(pid, vs.split("-").map(Number))), " ", /*#__PURE__*/React.createElement("span", {
      className: "small",
      style: {
        fontStyle: "normal"
      }
    }, __t("· "), __t(refFor(id))));
  })))), __t(notes.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-label"
  }, __t("What you noticed")), __t(notes.map((n, i) => /*#__PURE__*/React.createElement("p", {
    key: i,
    className: "note-q"
  }, __t(n.note), " ", /*#__PURE__*/React.createElement("span", {
    className: "small",
    style: {
      fontStyle: "normal"
    }
  }, __t("· "), __t(fmtShort(new Date(n.date + "T12:00"))))))))), __t(paused.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "card stack",
    style: {
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-label"
  }, __t("Paused practices")), __t(paused.map((h, i) => /*#__PURE__*/React.createElement("div", {
    key: h.id,
    className: "stack",
    style: {
      gap: 8,
      padding: "12px 0",
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "small"
  }, __t(PATHS[topicOf(h)].label), __t(h.pausedOn ? ` · paused ${fmtShort(new Date(h.pausedOn + "T12:00"))}` : "")), /*#__PURE__*/React.createElement(HabitLines, {
    h: h
  }), /*#__PURE__*/React.createElement("button", {
    className: "chip",
    style: {
      alignSelf: "flex-start"
    },
    onClick: () => resume(h)
  }, __t("Bring it back"))))))));
}
/* ─────────── FEEDBACK (for reviewers) ─────────── */
/* ─────────── TOPICS, SNAPSHOT, LIMIT ─────────── */
function AreaList({
  data,
  set,
  pick,
  setPick,
  extraLive,
  practicing
}) {
  const toggleInterest = id => set({
    interest: data.interest.includes(id) ? data.interest.filter(x => x !== id) : [...data.interest, id]
  });
  const live = [...AREAS.filter(a => a.live), ...(extraLive || [])];
  return /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10
    }
  }, __t(live.map(a => /*#__PURE__*/React.createElement(Choice, {
    key: a.id,
    title: a.t,
    sub: a.s,
    on: pick === a.id,
    onClick: () => setPick(a.id),
    extra: practicing && practicing.has(a.id) && /*#__PURE__*/React.createElement("span", {
      className: "soon"
    }, __t("Practicing"))
  }))), __t(AREAS.filter(a => !a.live).map(a => /*#__PURE__*/React.createElement(Choice, {
    key: a.id,
    dim: true,
    title: a.t,
    sub: a.s,
    on: data.interest.includes(a.id),
    onClick: () => toggleInterest(a.id),
    extra: /*#__PURE__*/React.createElement("span", {
      className: "soon"
    }, __t(data.interest.includes(a.id) ? "✓ We'll tell you" : "Coming soon"))
  }))));
}
function Topics({
  data,
  set,
  go,
  back
}) {
  const [pick, setPick] = useState(null);
  const practicing = new Set(activeHabits(data).map(topicOf));
  const n = activeHabits(data).length;
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 18,
      paddingBottom: 130
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    onBack: back
  }), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t("Add a practice")), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t("What would you like to work on?")), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t(n >= 2 ? "You already have two practices going. You can still look around; we'll check with you before adding a third." : "Choose a topic, then a teaching. One or two practices at a time works best."))), /*#__PURE__*/React.createElement(AreaList, {
    data: data,
    set: set,
    pick: pick,
    setPick: setPick,
    practicing: practicing,
    extraLive: [{
      id: "explore",
      t: "Who Jesus is",
      s: "What he said and what he was like",
      live: true
    }]
  }), /*#__PURE__*/React.createElement("div", {
    className: "dock"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    disabled: !pick,
    onClick: () => go("browse", {
      path: pick
    })
  }, __t("See the teachings"))));
}
function Snapshot({
  data,
  update,
  go,
  params
}) {
  const f = FOCUS[params.topic];
  const [v, setV] = useState(null);
  const next = skip => {
    if (!skip) update(d => ({
      ...d,
      baseline: {
        ...(d.baseline || {}),
        focus: {
          ...((d.baseline || {}).focus || {}),
          [params.topic]: v
        }
      }
    }));
    go("remind", {
      habitId: params.habitId,
      replaced: params.replaced
    }, {
      replace: true
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "screen stack",
    style: {
      gap: 20,
      paddingBottom: 150
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 8,
      paddingTop: 24
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, __t("Your starting point")), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, __t("A starting point for "), __t(PATHS[params.topic].label.toLowerCase())), /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, __t("One question, so your weekly reflection can show what moves. Only you see this."))), /*#__PURE__*/React.createElement("div", {
    className: "stack",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "h3"
  }, __t(f.q)), /*#__PURE__*/React.createElement(Scale, {
    name: f.short,
    value: v,
    onChange: setV,
    labels: f.labels
  })), /*#__PURE__*/React.createElement("div", {
    className: "dock"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    disabled: !v,
    onClick: () => next(false)
  }, __t("Continue")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-text",
    onClick: () => next(true)
  }, __t("Skip"))));
}
function CareNote() {
  return /*#__PURE__*/React.createElement("div", {
    className: "card-tint stack",
    style: {
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "h3",
    style: {
      fontSize: 16
    }
  }, __t("A note on anxiety")), /*#__PURE__*/React.createElement("p", {
    className: "lede",
    style: {
      fontSize: 15
    }
  }, __t("These practices aren't treatment. If anxiety is making everyday life hard, a doctor or counselor can help, and seeing one fits fine alongside this. If you're in crisis, call or text 988 (US), any time.")));
}
function HardWeek() {
  return /*#__PURE__*/React.createElement("div", {
    className: "card stack",
    style: {
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "h3"
  }, __t("That sounds like a very hard week")), /*#__PURE__*/React.createElement("p", {
    className: "lede",
    style: {
      fontSize: 15
    }
  }, __t("You don't have to carry it alone. Consider telling someone you trust, or talking with a counselor or doctor. If you're in crisis or thinking about harming yourself, call or text 988 (US), any time.")));
}
function LimitSheet({
  data,
  limit,
  onClose,
  onSwap,
  onContinue,
  onLater
}) {
  const act = activeHabits(data);
  const [mode, setMode] = useState("ask");
  const [pick, setPick] = useState(null);
  const subject = limit.kind === "resume" ? limit.habit : limit.draft;
  const t = tById(subject.teachingId);
  return /*#__PURE__*/React.createElement("div", {
    className: "overlay",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "sheet stack",
    style: {
      gap: 14
    },
    onClick: e => e.stopPropagation(),
    role: "dialog",
    "aria-label": "Adding another habit"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grabber"
  }), __t(mode === "ask" ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "h3"
  }, __t("You already have "), __t(act.length === 2 ? "two" : act.length), __t(" practices going")), /*#__PURE__*/React.createElement("p", {
    className: "prose",
    style: {
      fontSize: 16
    }
  }, __t("Research shows that working on one or two habits tends to be more successful than trying to do too much.")), /*#__PURE__*/React.createElement("div", {
    className: "card-tint stack",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "small"
  }, __t(limit.kind === "resume" ? "Bringing back" : "Adding"), __t(" · "), __t(PATHS[t.path].label)), /*#__PURE__*/React.createElement(HabitLines, {
    h: subject
  })), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: () => setMode("swap")
  }, __t("Swap out another habit")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-quiet",
    onClick: onContinue
  }, __t("Continue")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-text",
    onClick: onLater
  }, __t("Don't add this habit yet"))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "h3"
  }, __t("Which practice should step aside?")), /*#__PURE__*/React.createElement("p", {
    className: "lede",
    style: {
      fontSize: 15
    }
  }, __t("It's paused, not deleted. Its history stays, and you can bring it back from Progress.")), __t(act.map(h => /*#__PURE__*/React.createElement(Choice, {
    key: h.id,
    on: pick === h.id,
    onClick: () => setPick(h.id),
    title: PATHS[topicOf(h)].label,
    sub: `When I ${h.trigger}, I will ${h.action}`
  }))), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    disabled: !pick,
    onClick: () => onSwap(pick)
  }, __t(limit.kind === "resume" ? "Pause it and bring this one back" : "Pause it and add the new one")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-text",
    onClick: () => setMode("ask")
  }, __t("Back"))))));
}

/* ─────────── ADMIN ─────────── */
function AdminSheet({
  item,
  onSave,
  onRestore,
  onClose
}) {
  const lead = item.key.match(/^\s*/)[0],
    trail = item.key.match(/\s*$/)[0];
  const [val, setVal] = useState(item.text.trim());
  const [state, setState] = useState("idle");
  const [msg, setMsg] = useState("");
  const changed = item.key !== item.text;
  const run = async p => {
    setState("saving");
    const r = await p;
    if (r.ok) onClose();else {
      setState("error");
      setMsg(r.msg);
    }
  };
  const save = () => run(onSave(item.key, lead + val.trim() + trail));
  const restore = () => run(onRestore(item.key));
  return /*#__PURE__*/React.createElement("div", {
    className: "overlay",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "sheet stack",
    style: {
      gap: 12
    },
    onClick: e => e.stopPropagation(),
    role: "dialog",
    "aria-label": "Edit text"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grabber"
  }), /*#__PURE__*/React.createElement("span", {
    className: "h3"
  }, "Edit text"), /*#__PURE__*/React.createElement("label", {
    htmlFor: "admin-text",
    className: "small",
    style: {
      fontWeight: 700,
      color: "var(--ink-2)"
    }
  }, "New wording"), /*#__PURE__*/React.createElement("textarea", {
    id: "admin-text",
    className: "textarea",
    style: {
      fontFamily: "var(--sans)"
    },
    rows: Math.min(12, Math.max(2, Math.ceil(val.length / 38))),
    value: val,
    onChange: e => setVal(e.target.value),
    autoFocus: true
  }), changed && /*#__PURE__*/React.createElement("p", {
    className: "small",
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("b", null, "Original:"), " ", item.key), /*#__PURE__*/React.createElement("p", {
    className: "small",
    style: {
      margin: 0
    }
  }, "Saving changes this wording everywhere it appears, for everyone who opens the link."), state === "error" && /*#__PURE__*/React.createElement("p", {
    className: "small",
    style: {
      margin: 0,
      color: "var(--ink)"
    }
  }, /*#__PURE__*/React.createElement("b", null, "Couldn't save."), " ", msg), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    disabled: state === "saving" || !val.trim() || lead + val.trim() + trail === item.text,
    onClick: save
  }, state === "saving" ? "Saving…" : "Save for everyone"), changed && /*#__PURE__*/React.createElement("button", {
    className: "btn btn-quiet",
    disabled: state === "saving",
    onClick: restore
  }, "Restore the original"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-text",
    onClick: onClose
  }, "Cancel")));
}
/* ─────────── ROOT ─────────── */
