// ナビゲーションリンクのクリックでセクションを切り替える
document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const sectionId = link.getAttribute('data-section');
    document.querySelectorAll('.app-section').forEach((sec) => {
      sec.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    // モーダルが開いていた場合は閉じる
    closeAllModals();
  });
});

// バーンアウトチェックのフォーム処理
const burnoutForm = document.getElementById('burnout-form');
const burnoutResult = document.getElementById('burnout-result');

burnoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(burnoutForm);
  let score = 0;
  for (const value of formData.values()) {
    score += parseInt(value, 10);
  }
  let message = '';
  if (score <= 8) {
    message =
      'ストレスは比較的低い状態です。引き続き休養や趣味の時間を大切にし、良い状態を保ちましょう。';
  } else if (score <= 12) {
    message =
      '少し疲れが溜まっているようです。適度な休息や運動、睡眠時間の確保を意識しましょう。';
  } else if (score <= 16) {
    message =
      '疲労感が高まっています。睡眠不足や人間関係のストレスが原因かもしれません。信頼できる人に相談するか、カウンセリングを検討してみましょう。';
  } else {
    message =
      '非常に疲れている状態です。バーンアウトの危険性があります。早急に休養を取り、専門家のサポートを受けることをおすすめします。';
  }
  burnoutResult.textContent = message;
  burnoutResult.hidden = false;
});

// キャリア価値観チェックコンテナと求人リソースコンテナ
const careerSurveyBtn = document.getElementById('career-survey-btn');
const jobResourcesBtn = document.getElementById('job-resources-btn');
const careerSurveyContainer = document.getElementById('career-survey-container');
const jobResourcesContainer = document.getElementById('job-resources-container');

// ボタンをクリックすると対応するコンテナを表示/非表示にする
careerSurveyBtn.addEventListener('click', () => {
  const visible = !careerSurveyContainer.hidden;
  closeAllCollapsibles();
  if (!visible) {
    careerSurveyContainer.hidden = false;
  }
});

jobResourcesBtn.addEventListener('click', () => {
  const visible = !jobResourcesContainer.hidden;
  closeAllCollapsibles();
  if (!visible) {
    jobResourcesContainer.hidden = false;
  }
});

// 折りたたみコンテナを閉じる関数
function closeAllCollapsibles() {
  careerSurveyContainer.hidden = true;
  jobResourcesContainer.hidden = true;
  // 結果表示のリセット
  careerResult.hidden = true;
}

// 閉じる関数は折りたたみを閉じる動作に委譲
function closeAllModals() {
  closeAllCollapsibles();
}

// キャリア価値観フォームの処理
const careerForm = document.getElementById('career-form');
const careerResult = document.getElementById('career-result');
careerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(careerForm);
  const priority = data.get('c1');
  const challenge = data.get('c2');
  const anxiety = data.get('c3');
  let resultMessage = '';
  // メッセージの生成
  resultMessage += `重視していること: ${priority}\n`;
  resultMessage += `挑戦したいこと: ${challenge}\n`;
  resultMessage += `不安なこと: ${anxiety}\n\n`;
  // 参考アドバイス
  resultMessage += 'アドバイス:\n';
  if (priority === '給与・賞与') {
    resultMessage +=
      '経済面を重視している場合は、給与水準の高い業界を調べると同時に、物価や生活費を考慮した長期的な資金計画も立てましょう。給与がストレスの大きな要因になり得ることが調査で示されています。\n';
  } else if (priority === '仕事内容') {
    resultMessage +=
      '仕事内容に重きを置く場合は、自己の強みや興味を整理し、専門性を高める勉強や資格取得を検討すると良いでしょう。\n';
  } else if (priority === '人間関係') {
    resultMessage +=
      '職場の人間関係が重要な場合は、企業文化やチーム体制をよく調べ、面談で働く環境を確認することが大切です。\n';
  } else if (priority === '働き方の柔軟性') {
    resultMessage +=
      'リモートワークやフレックス制度がある企業を探し、仕事と生活のバランスを取りやすい環境を選びましょう。\n';
  } else if (priority === '社会的意義') {
    resultMessage +=
      '社会貢献性の高いNPOや環境分野など、理念に共感できる職種を検討してみてください。\n';
  }
  resultMessage += '具体的な行動計画を立て、ステップごとに準備を進めることが転職成功の鍵です。';
  careerResult.textContent = resultMessage;
  careerResult.hidden = false;
});