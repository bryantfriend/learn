export const languages = {
  en: 'English', ru: 'Русский', zh: '简体中文', tr: 'Türkçe',
};

const copy = {
  en: ['Quarter 2', 'Study guides', 'Geography', 'Global Perspectives', 'Grade 8', 'Language',
    'Choose your language', 'All study guides', 'Start studying', 'Continue studying',
    'Topics', 'Questions answered correctly', 'Explore the diagram', 'Quick check',
    'Correct', 'Try again', 'Apply what you learned', 'Show a worked answer',
    'Previous topic', 'Next topic', 'Choose your class and subject.', 'Practice complete',
    'Print the QR handout', 'You can change the language any time.', 'Choose another guide',
    ['Walk', 'Bike', 'Bus', 'Car'], 'Number of pupils', 'Group', 'Lesson sources'],
  ru: ['2-я четверть', 'Учебные материалы', 'География', 'Глобальные перспективы', '8-й класс', 'Язык',
    'Выбери язык', 'Все материалы', 'Начать', 'Продолжить',
    'Темы', 'Правильные ответы', 'Изучи схему', 'Проверь себя',
    'Верно', 'Попробуй ещё раз', 'Примени знания', 'Показать пример ответа',
    'Предыдущая тема', 'Следующая тема', 'Выбери класс и предмет.', 'Практика завершена',
    'Распечатать лист с QR-кодами', 'Язык можно сменить в любой момент.', 'Выбрать другой предмет',
    ['Пешком', 'Вело', 'Автобус', 'Машина'], 'Число учащихся', 'Группа', 'Источники урока'],
  zh: ['第 2 学季', '复习指南', '地理', '全球视野', '八年级', '语言',
    '请选择语言', '全部复习指南', '开始复习', '继续复习',
    '主题', '答对题数', '探索图示', '随堂自测',
    '答对了', '再试一次', '学以致用', '查看示范答案',
    '上一主题', '下一主题', '请选择班级和科目。', '练习已完成',
    '打印二维码讲义', '你可以随时更改语言。', '选择另一份指南',
    ['步行', '骑车', '公交', '汽车'], '学生人数', '组别', '课堂资料来源'],
  tr: ['2. Çeyrek', 'Çalışma rehberleri', 'Coğrafya', 'Küresel Perspektifler', '8. Sınıf', 'Dil',
    'Dilini seç', 'Tüm çalışma rehberleri', 'Çalışmaya başla', 'Çalışmaya devam et',
    'Konular', 'Doğru yanıtlanan sorular', 'Şemayı incele', 'Kendini sına',
    'Doğru', 'Tekrar dene', 'Öğrendiklerini uygula', 'Örnek yanıtı göster',
    'Önceki konu', 'Sonraki konu', 'Sınıfını ve dersini seç.', 'Alıştırma tamamlandı',
    'QR kod sayfasını yazdır', 'Dili istediğin zaman değiştirebilirsin.', 'Başka rehber seç',
    ['Yürüme', 'Bisiklet', 'Otobüs', 'Araba'], 'Öğrenci sayısı', 'Grup', 'Ders kaynakları'],
};

const keys = ['quarter', 'guides', 'geo', 'gp', 'grade8', 'language', 'choose', 'all',
  'start', 'continue', 'topics', 'progress', 'explore', 'quiz', 'correct', 'retry',
  'apply', 'model', 'previous', 'next', 'pick', 'complete', 'print', 'switch',
  'another', 'modes', 'pupils', 'group', 'sources'];

export const strings = Object.fromEntries(Object.entries(copy).map(([lang, values]) =>
  [lang, Object.fromEntries(keys.map((key, index) => [key, values[index]]))]));
