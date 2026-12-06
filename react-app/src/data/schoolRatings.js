// Fraser Institute overall rating out of 10 for schools on the community pages.
// Elementary: Report Card on Ontario's Elementary Schools 2025 (published Jan 2026).
// Secondary:  Report Card on Ontario's Secondary Schools 2025.
// Schools missing here have no rating in the report (new, or too few results).

export const RATING_SOURCE = {
  zh: "评分：菲沙研究所（Fraser Institute）2025 年安省学校报告，满分 10 分。",
  en: "Ratings: Fraser Institute Report Cards on Ontario's schools, 2025 (out of 10).",
};

const RATINGS = {
  // Public · YRDSB — elementary
  "Bayview Hill ES": 8.0,
  "Beckett Farm PS": 8.1,
  "Castlemore PS": 9.2,
  "Donald Cousens PS": 8.9,
  "Doncrest PS": 8.3,
  "Fred Varley PS": 7.6,
  "John McCrae PS": 7.5,
  "O.M. MacKillop PS": 5.8,
  "Parkview PS": 7.6,
  "Pleasantville PS": 6.6,
  "Redstone PS": 8.0,
  "Richmond Rose PS": 7.9,
  "Silver Pines PS": 7.1,
  "Silver Stream PS": 9.3,
  "Sixteenth Avenue PS": 6.5,
  "Stonebridge PS": 9.1,
  "Unionville PS": 7.1,
  "Walter Scott PS": 3.9,
  "Wismer PS": 8.5,
  // Public · YRDSB — secondary
  "Alexander Mackenzie HS": 8.5,
  "Bayview SS": 9.2,
  "Bur Oak SS": 8.9,
  "Langstaff SS": 5.2,
  "Markville SS": 9.0,
  "Pierre Elliott Trudeau HS": 9.5,
  "Richmond Green SS": 8.3,
  "Richmond Hill HS": 8.3,
  "Thornlea SS": 8.9,
  "Unionville HS": 9.0,
  // Catholic · YCDSB — elementary
  "All Saints CES": 9.1,
  "Christ the King CES": 8.9,
  "Father Henri J.M. Nouwen CES": 9.2,
  "Our Lady Help of Christians CES": 7.7,
  "San Lorenzo Ruiz CES": 8.5,
  "St. Joseph (Richmond Hill) CES": 7.0,
  "St. Mary Immaculate CES": 8.7,
  "St. Matthew CES": 6.7,
  "St. Monica CES": 7.2,
  // Catholic · YCDSB — secondary
  "St. Augustine CHS": 10.0,
  "St. Brother André CHS": 7.9,
  "St. Robert CHS": 10.0,
  "St. Theresa of Lisieux CHS": 10.0,
};

export const ratingFor = (name) => RATINGS[name];
