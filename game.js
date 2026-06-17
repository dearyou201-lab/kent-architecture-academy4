let player = {
    name: "",
    house: "",
    title: "",
    creativity: 0,
    structure: 0,
    law: 0,
    communication: 0,
    benchChoice: "",
    draftChoice: ""
};

const scenes = [

{
    speaker:"Narrator",
    text:"ここは魔法が存在する世界。"
},

{
    speaker:"Narrator",
    text:"建築は、人々の願いを形にする魔法だった。"
},

{
    speaker:"エレノア",
    text:"ようこそ。"
},

{
    speaker:"エレノア",
    text:"ケント建築学院へ。"
},

{
    speaker:"エレノア",
    text:"この学院には The Living Blueprint と呼ばれる生きた設計図があります。"
},

{
    speaker:"エレノア",
    text:"建築魔導士は卒業の日、自らの設計図をここへ刻みます。"
}

];

let currentScene = -1;
let gameStarted = false;

const speakerName =
    document.getElementById("speaker-name");

const messageText =
    document.getElementById("message-text");

const nextButton =
    document.getElementById("next-button");

nextButton.addEventListener(
    "click",
    nextScene
);

function nextScene() {

    if(!gameStarted){

        const inputName =
            prompt("名前を入力してください");

        player.name =
            inputName || "新入生";
            updateStatus();

        gameStarted = true;
    }

    currentScene++;

if(currentScene >= scenes.length){

    startQuiz();

background.style.backgroundImage =
    'url("bg/blueprint.jpg")';

    return;
}

    const scene =
        scenes[currentScene];

    speakerName.textContent =
        scene.speaker;

    messageText.textContent =
        scene.text;
}
const quizQuestions = [
{
    question: "古びた橋を調査する。最初に確認するのは？",
    answers: [
        ["美しさ","creativity"],
        ["安全性","structure"],
        ["法規","law"],
        ["利用者","communication"]
    ]
},
{
    question: "課題提出は明日。まず何をする？",
    answers: [
        ["アイデアを考える","creativity"],
        ["完成を優先する","structure"],
        ["条件を確認する","law"],
        ["先輩に相談する","communication"]
    ]
}

,{
    question: "ドラゴン伯爵から依頼が来た。最も気になるのは？",
    answers: [
        ["どんな建物を望んでいるか","creativity"],
        ["建物が崩れないか","structure"],
        ["法規的に問題ないか","law"],
        ["依頼主と信頼関係を築けるか","communication"]
    ]
}

,{
    question: "あなたが一番嬉しい瞬間は？",
    answers: [
        ["完成した建物を見て感動される","creativity"],
        ["難しい構造が成立した","structure"],
        ["申請が一発で通った","law"],
        ["施主に感謝された","communication"]
    ]
}

,{
    question: "学長からの質問。『建築とは何だと思うかね？』",
    answers: [
        ["夢を形にするもの","creativity"],
        ["人を守るもの","structure"],
        ["社会を支える仕組み","law"],
        ["人と人を繋ぐもの","communication"]
    ]
}
,{
    question: "夜遅く。フクロウ便が届いた。『打合せ開始10分前ですが修正お願いします』",
    answers: [
        ["美しく修正する","creativity"],
        ["構造を確認する","structure"],
        ["正式な依頼か確認する","law"],
        ["とりあえず相手に連絡する","communication"]
    ]
}
];

let currentQuestion = 0;

function startQuiz(){

    currentQuestion = 0;

    showQuestion();
}

function showQuestion(){

    const question =
        quizQuestions[currentQuestion];

    speakerName.textContent =
        "The Living Blueprint";

    messageText.textContent =
        question.question;

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    question.answers.forEach(answer => {

        const button =
            document.createElement("button");

        button.textContent =
            answer[0];

        button.onclick = function(){
          
          player[answer[1]]++;

            nextQuestion();
        };

        choices.appendChild(button);
    });

    nextButton.style.display =
        "none";
}

function nextQuestion(){

    currentQuestion++;

if(currentQuestion >= quizQuestions.length){

    showResult();

    return;
}

    showQuestion();
}
function showResult(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "The Living Blueprint";

    messageText.textContent =
        "あなたの所属寮が決定しました。";

    const button =
        document.createElement("button");

    button.textContent =
        "結果を見る";

    button.onclick =
        showHouseResult;

    choices.appendChild(button);
}

function showHouseResult(){
  

let scores = {
    "オーレリア": player.creativity,
    "ストーンフォージ": player.structure,
    "シルバークイル": player.law,
    "ワイルドルート": player.communication
};

let winner = "ワイルドルート";
let maxScore = -1;

for(let house in scores){

    if(scores[house] > maxScore){

        maxScore = scores[house];
        winner = house;
    }
}

player.house = winner;

let title = "";

if(player.creativity === 6){

    title =
        "Pure Aurelia\n創造の探求者";
}
else if(player.structure === 6){

    title =
        "Pure Stoneforge\n不動の建築師";
}
else if(player.law === 6){

    title =
        "Pure Silverquill\n叡智の記録者";
}

else if(player.communication === 6){

    title =
        "Pure Wildroot\n人々を繋ぐ者";
}
player.title = title;

  updateStatus();

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "The Living Blueprint";

messageText.textContent =
    "あなたは" + player.house +
    "寮に所属します。";

if(title !== ""){

    messageText.textContent +=
        "\n\n称号獲得！\n" + title;
}

    const button =
        document.createElement("button");

    button.textContent =
        "寮へ向かう";

    button.onclick =
        showDormIntro;

    choices.appendChild(button);
}

function showDormIntro(){
if(player.house === "オーレリア"){

    background.style.backgroundImage =
        'url("bg/aurelia.jpg")';
}
else if(player.house === "ストーンフォージ"){

    background.style.backgroundImage =
        'url("bg/stoneforge.jpg")';
}
else if(player.house === "シルバークイル"){

    background.style.backgroundImage =
        'url("bg/silverquill.jpg")';
}
else{

    background.style.backgroundImage =
        'url("bg/wildroot.jpg")';
}

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

speakerName.textContent =
    player.house + "寮";

if(player.house === "オーレリア"){

    messageText.textContent =
        "創造性と美を追求する芸術家たちの寮です。";
}
else if(player.house === "ストーンフォージ"){

    messageText.textContent =
        "構造と技術を極める職人気質の寮です。";
}
else if(player.house === "シルバークイル"){

    messageText.textContent =
        "知識と研究を愛する学究派の寮です。";
}
else{

    messageText.textContent =
        "自然と人との繋がりを大切にする寮です。";
}

    const button =
        document.createElement("button");

if(player.house === "オーレリア"){

    button.textContent =
        "アリアに会う";
}
else if(player.house === "ストーンフォージ"){

    button.textContent =
        "ローワンに会う";
}
else if(player.house === "シルバークイル"){

    button.textContent =
        "ジョランに会う";
}
else{

    button.textContent =
        "ライラに会う";
}

if(player.house === "オーレリア"){

    button.onclick =
        showAria;
}
else if(player.house === "ストーンフォージ"){

    button.onclick =
        showRowan;
}
else if(player.house === "シルバークイル"){

    button.onclick =
        showJoran;
}
else{

    button.onclick =
        showLyra;
}

function showAria(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "アリア";

messageText.textContent =
    "新入生？\n\n建築好きなん？";

const button1 =
    document.createElement("button");

button1.textContent =
    "もちろん";

button1.onclick =
    showAriaTalk;

choices.appendChild(button1);

const button2 =
    document.createElement("button");

button2.textContent =
    "うなずく";

button2.onclick =
    showAriaTalk;

choices.appendChild(button2);
}

function showAriaTalk(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "アリア";

    messageText.textContent =
        "ええやん。\n\n好きなことを仕事にできるんは強いで。\n\nオーレリアは変なやつばっかりやけど、面白い寮や。";

    const button =
        document.createElement("button");

    button.textContent =
        "よろしくお願いします";

    button.onclick =
        showMorning;

    choices.appendChild(button);
}

    choices.appendChild(button);
}

function showRowan(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "ローワン";

messageText.textContent =
    "新入生か。\n\nまぁ頑張れ。";

const button1 =
    document.createElement("button");

button1.textContent =
    "ありがとう";

button1.onclick =
    showRowanTalk;

choices.appendChild(button1);

const button2 =
    document.createElement("button");

button2.textContent =
    "うなずく";

button2.onclick =
    showRowanTalk;

choices.appendChild(button2);
}

function showRowanTalk(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "ローワン";

    messageText.textContent =
        "ほうやなぁ。\n\nストーンフォージは構造好きばっかりや。\n\nどれだけ綺麗でもな。\n崩れたら終わりや。";

    const button =
        document.createElement("button");

    button.textContent =
        "よろしくお願いします";

    button.onclick =
        showMorning;

    choices.appendChild(button);
}

function showJoran(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "ジョラン";

messageText.textContent =
    "新入生？\n\n分からんことあったら聞いて。";

const button1 =
    document.createElement("button");

button1.textContent =
    "お願いします";

button1.onclick =
    showJoranTalk;

choices.appendChild(button1);

const button2 =
    document.createElement("button");

button2.textContent =
    "うなずく";

button2.onclick =
    showJoranTalk;

choices.appendChild(button2);
}

function showJoranTalk(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "ジョラン";

    messageText.textContent =
        "学院は広いし、ルールも多いからな。\n\nでも大丈夫や。\n\n知識は裏切らん。\n\n調べた分だけ強くなる。";

    const button =
        document.createElement("button");

    button.textContent =
        "よろしくお願いします";

    button.onclick =
        showMorning;

    choices.appendChild(button);
}

function showLyra(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "ライラ";

messageText.textContent =
    "おーい！\n\n新入生やん！\n\n案内したるわ！";

const button1 =
    document.createElement("button");

button1.textContent =
    "お願いします";

button1.onclick =
    showLyraTalk;

choices.appendChild(button1);

const button2 =
    document.createElement("button");

button2.textContent =
    "ありがとうございます";

button2.onclick =
    showLyraTalk;

choices.appendChild(button2);
}

function showLyraTalk(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "ライラ";

messageText.textContent =
    "建築ってな。\n\n図面描くだけちゃうねん。\n\n人がおるから建物ができるんや。\n\n困ったら先輩捕まえ。\n\nだいたい何とかなる！";

    const button =
        document.createElement("button");

    button.textContent =
        "よろしくお願いします";

    button.onclick =
        showMorning;

    choices.appendChild(button);
}

function showMorning(){
  
  background.style.backgroundImage =
    'url("bg/courtyard.jpg")';

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "Narrator";

    messageText.textContent =
        "翌朝―― ケント建築学院。";

    const button =
        document.createElement("button");

    button.textContent =
        "授業へ向かう";
        button.onclick =
    showBenchAssignment;

    choices.appendChild(button);
}

function showBenchAssignment(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "教授";

    messageText.textContent =
        "中庭に設置するベンチを設計してください。";

    addBenchChoice(
        "美しいデザインを優先する"
    );

    addBenchChoice(
        "強度を優先する"
    );

    addBenchChoice(
        "利用者を観察する"
    );

    addBenchChoice(
        "条件整理から始める"
    );
}

function addBenchChoice(text){

    const button =
        document.createElement("button");

    button.textContent = text;

button.onclick = function(){

    player.benchChoice = text;

    showBenchResult();
};

    document
        .getElementById("choices")
        .appendChild(button);
}

function showBenchResult(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "エレノア";

    messageText.textContent =
        "悪くありません。建築はまず人や場所を知ることから始まります。";

    const button =
        document.createElement("button");

    button.textContent =
        "講評を聞く";

    button.onclick =
        showBenchReview;

    choices.appendChild(button);
}
function showBenchReview(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "エレノア";

if(player.benchChoice ===
    "美しいデザインを優先する"){

    messageText.textContent =
        "発想力がありますね。建築は人の心を動かすこともできます。";
}
else if(player.benchChoice ===
    "強度を優先する"){

    messageText.textContent =
        "堅実な考え方です。どれほど美しくても、安全でなければ建築は成り立ちません。";
}
else if(player.benchChoice ===
    "利用者を観察する"){

    messageText.textContent =
        "良い視点です。建築は人のためにあります。利用者を知ることは設計の第一歩です。";
}
else if(player.benchChoice ===
    "条件整理から始める"){

    messageText.textContent =
        "設計の基本を理解していますね。条件整理は良い建築への第一歩です。";
}
else{

    messageText.textContent =
        "建築に正解はありません。だからこそ面白いのです。";
}

    const button =
        document.createElement("button");

    button.textContent =
        "寮へ帰る";

    button.onclick =
        showMonth1Ending;

    choices.appendChild(button);
}
function showMonth1Ending(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "エレノア";

    messageText.textContent =
        "まずは魔法建築士への第一歩ですね";

    const button =
        document.createElement("button");

    button.textContent =
        "Month1 Complete";

    button.onclick =
        showMonth1Complete;

    choices.appendChild(button);
}
function showMonth1Complete(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

speakerName.textContent =
    "The Living Blueprint";

messageText.textContent =
    "Month1 Complete\n\nベンチ課題を完了しました。\n\n建築はまず人や場所を知ることから始まります。\n\n次回：初めての魔法製図";

    const button =
        document.createElement("button");

    button.textContent =
        "続く";
        
        button.onclick =
    showMonth2;

    choices.appendChild(button);
}

function showMonth2(){

    background.style.backgroundImage =
        'url("bg/draftingroom.jpg")';

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "エレノア";

    messageText.textContent =
        "先月は建築の考え方を学びました。\n\n今月は魔法製図です。\n\nKentの建築家は図面に魔力を込めて設計を行います。";

    const button =
        document.createElement("button");

    button.textContent =
        "話を聞く";

    button.onclick =
        showMonth2Intro;

    choices.appendChild(button);
}

function showMonth2Intro(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "エレノア";

    messageText.textContent =
        "普通の図面は建物の形を記録します。\n\n魔法製図は建物の意図まで記録します。\n\n優しい建物なのか。\n強い建物なのか。\n人を集める建物なのか。\n\n図面に宿るのです。";

    const button =
        document.createElement("button");

    button.textContent =
        "やってみる";

    button.onclick =
        showDraftAssignment;

    choices.appendChild(button);
}

function showDraftAssignment(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "エレノア";

    messageText.textContent =
        "はじめての魔法製図を描いてみましょう。";

    addDraftChoice(
        "線を丁寧に描く"
    );

    addDraftChoice(
        "装飾を描き込む"
    );

    addDraftChoice(
        "魔力を流してみる"
    );

    addDraftChoice(
        "先輩に相談する"
    );
}

function addDraftChoice(text){

    const button =
        document.createElement("button");

    button.textContent = text;

    button.onclick = function(){

        player.draftChoice = text;

        showDraftResult();
    };

    choices.appendChild(button);
}

function showDraftResult(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "エレノア";

    messageText.textContent =
        "魔法製図が完成しました。";

    const button =
        document.createElement("button");

    button.textContent =
        "講評を聞く";

    button.onclick =
        showDraftReview;

    choices.appendChild(button);
}

function showDraftReview(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "エレノア";

    if(player.draftChoice ===
        "線を丁寧に描く"){

        messageText.textContent =
            "良いですね。\n\n正確な図面は建築家の基本です。";
    }

    else if(player.draftChoice ===
        "装飾を描き込む"){

        messageText.textContent =
            "面白い発想です。\n\n図面にも個性は現れます。";
    }

    else if(player.draftChoice ===
        "魔力を流してみる"){

        messageText.textContent =
            "積極的ですね。\n\n失敗を恐れない姿勢は大切です。";
    }

    else if(player.draftChoice ===
        "先輩に相談する"){

        messageText.textContent =
            "周囲を頼ることも立派な技術です。";
    }

    const button =
        document.createElement("button");

    button.textContent =
        "次へ";

    button.onclick =
        showMonth2Ending;

    choices.appendChild(button);
}

function showMonth2Ending(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

    speakerName.textContent =
        "エレノア";

    messageText.textContent =
        "まだ不完全ですが、確かに魔法製図になっています。\n\n来月は学院探索です。";

    const button =
        document.createElement("button");

    button.textContent =
        "Month2 Complete";

    button.onclick =
        showMonth2Complete;

    choices.appendChild(button);
}

function showMonth2Complete(){

    const choices =
        document.getElementById("choices");

    choices.innerHTML = "";

speakerName.textContent =
    "The Living Blueprint";

messageText.textContent =
    "Month2 Complete\n\n魔法製図課題を完了しました。\n\n製図は建築士において最も身近で必要不可欠な作業となります。\n\n次回：学院探索レポート";

    const button =
        document.createElement("button");

    button.textContent =
        "続く";
        
        button.onclick =
    showMonth3;

    choices.appendChild(button);
}


function updateStatus(){

    const nameElement =
        document.getElementById("player-name");

    const houseElement =
        document.getElementById("player-house");

    if(nameElement){

        nameElement.textContent =
            player.name || "新入生";
    }

    if(houseElement){

        houseElement.textContent =
            player.house || "未所属";
    }
}