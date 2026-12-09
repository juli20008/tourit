// Featured communities (homepage "重点社区" + /community/:slug pages).
// Text pairs are [中文, English]. `match` = values of the listing `neighborhood`
// field (Realm "Community") counted as this community. `center` = map centre.
// schools: designated (catchment) schools from the YRDSB and YCDSB boundary
// services for 2026-27, sampled across each community (Dec 2026). programs =
// regional application programs (IB / Arts) whose boundary covers the area.
// facilities: hospital (with ER) / library / community centre / park — [zh, en, drive minutes].
// life: free-flow drive minutes from the community centre (OSRM), POIs from OSM.

const COMMUNITIES = [
  {
    slug: "berczy", zh: "Berczy", en: "Berczy", city: ["万锦", "Markham"],
    tag: ["名校热门", "Top schools"],
    match: ["Berczy"], center: [43.8906, -79.3045],
    tagline: ["规划完善的家庭社区，名校环绕", "A planned family community surrounded by top schools"],
    intro: [
      "Berczy 位于万锦市中北部，是 2000 年前后规划建成的成熟社区。街道整齐、公园和步道串联各个住宅区，生活氛围安静友好，是万锦华人家庭最受欢迎的社区之一。",
      "Berczy is a mature, master-planned community in north-central Markham, built mostly around 2000. Tidy streets, parks and trails link the neighbourhoods, and it is one of the most sought-after communities for families in Markham.",
    ],
    highlights: [
      [["名校学区", "Sought-after schools"], ["区内及周边有多所口碑很好的公立中小学，是很多家庭选择这里的首要原因。", "Several well-regarded public schools in and around the community are the main reason many families choose it."]],
      [["新式规划", "Modern planning"], ["新城市主义设计，前门朝街、车库在后巷的街区与传统独立屋并存，绿地和公园分布均匀。", "New-urbanist design: rear-lane homes facing the street sit alongside traditional detached houses, with green space spread throughout."]],
      [["生活便利", "Everyday convenience"], ["靠近 Markville 商圈、超市和华人餐厅，开车到 404 / 407 高速都很方便。", "Close to the Markville shopping area, supermarkets and Chinese restaurants, with easy access to Highways 404 and 407."]],
    ],
    homes: ["以 2000 年后建成的独立屋、半独立和联排为主，户型方正。", "Mostly post-2000 detached homes, semis and townhouses with practical layouts."],
    schools: { public: ["Castlemore PS", "Beckett Farm PS", "Stonebridge PS", "Pierre Elliott Trudeau HS"], catholic: ["All Saints CES", "St. Augustine CHS"], programs: ["Unionville HS（艺术 Arts）", "Milliken Mills HS（IB）"] },
    facilities: {
      hospital: [["万锦 Markham Stouffville 医院", "Markham Stouffville Hospital", 13]],
      library: [["Angus Glen 图书馆", "Angus Glen Library", 6], ["Unionville 图书馆", "Unionville Library", 8]],
      centre: [["Centennial 社区中心", "Centennial Community Centre", 6], ["Angus Glen 社区中心", "Angus Glen Community Centre", 6]],
      park: [["Berczy Park", "Berczy Park", 2], ["Monarch Park", "Monarch Park", 5], ["Toogood Pond Park", "Toogood Pond Park", 10]],
    },
    life: {
      go: [["Mount Joy GO", 6], ["Centennial GO", 6]],
      hwy: [["404", "Elgin Mills / 16th Ave", 10], ["407", "Kennedy Rd", 9]],
      grocery: [["Foody Mart", "5221 Hwy 7", 7], ["Fusion Supermarket", "8360 Kennedy Rd", 9], ["T&T 大统华", "8339 Kennedy Rd", 9]],
      plaza: [["CF Markville", 7], ["新旺角 New Kennedy Square", 9], ["王府井 Wangfujing Mall", 11], ["万锦市中心 Downtown Markham", 11], ["First Markham Place", 13], ["太古广场 Pacific Mall", 15]],
    },
  },
  {
    slug: "angus-glen", zh: "Angus Glen", en: "Angus Glen", city: ["万锦", "Markham"],
    tag: ["高尔夫社区", "Golf community"],
    match: ["Angus Glen"], center: [43.8862, -79.3224],
    tagline: ["高尔夫球场旁的高端社区", "An upscale community beside a championship golf course"],
    intro: [
      "Angus Glen 以社区旁的 Angus Glen 高尔夫俱乐部得名，两座锦标赛级球场曾举办加拿大公开赛。社区以大户型独立屋为主，环境优美，配套有大型社区中心和图书馆。",
      "Angus Glen takes its name from the Angus Glen Golf Club next door, whose two championship courses have hosted the Canadian Open. The community is mostly large detached homes in a beautiful setting, with a major community centre and library.",
    ],
    highlights: [
      [["高尔夫与绿地", "Golf & green space"], ["紧邻 Angus Glen 高尔夫俱乐部，社区内绿化好、街道安静。", "Right next to the Angus Glen Golf Club, with leafy, quiet streets."]],
      [["社区中心", "Community centre"], ["Angus Glen 社区中心设有游泳池、冰场、健身房和图书馆，周末活动丰富。", "The Angus Glen Community Centre has pools, rinks, a gym and a library, with plenty going on at weekends."]],
      [["大户型住宅", "Larger homes"], ["以大面积独立屋为主，适合改善型家庭。", "Mostly larger detached homes, ideal for families moving up."]],
    ],
    homes: ["以大面积独立屋为主，也有部分联排。", "Mainly large detached homes, plus some townhouses."],
    schools: { public: ["Nokiidaa PS", "Pierre Elliott Trudeau HS"], catholic: ["St. Monica CES", "St. Augustine CHS"], programs: ["Unionville HS（艺术 Arts）", "Milliken Mills HS（IB）"] },
    facilities: {
      hospital: [["万锦 Markham Stouffville 医院", "Markham Stouffville Hospital", 15]],
      library: [["Angus Glen 图书馆", "Angus Glen Library", 2]],
      centre: [["Angus Glen 社区中心", "Angus Glen Community Centre", 2], ["Victoria Square 社区中心", "Victoria Square Community Centre", 7]],
      park: [["Berczy Park", "Berczy Park", 5], ["Toogood Pond Park", "Toogood Pond Park", 9]],
    },
    life: {
      go: [["Mount Joy GO", 10], ["Richmond Hill GO", 11]],
      hwy: [["404", "Elgin Mills / 16th Ave", 6], ["407", "Woodbine Ave", 10]],
      grocery: [["T&T 大统华", "9255 Woodbine Ave", 7], ["Fusion Supermarket", "8360 Kennedy Rd", 10], ["建兴 FreshWay", "3275 Hwy 7", 10], ["Winco Food Mart", "3155 Hwy 7", 10]],
      plaza: [["王府井 Wangfujing Mall", 6], ["First Markham Place", 9], ["时代广场 Times Square", 10], ["新旺角 New Kennedy Square", 10], ["万锦市中心 Downtown Markham", 10], ["CF Markville", 11]],
    },
  },
  {
    slug: "unionville", zh: "Unionville", en: "Unionville", city: ["万锦", "Markham"],
    tag: ["历史名镇", "Historic village"],
    match: ["Unionville", "Village Green-South Unionville", "Markville"],
    center: [43.8617, -79.3265],
    tagline: ["百年老街与名校兼具的经典社区", "A classic community with a historic main street and strong schools"],
    intro: [
      "Unionville 是万锦最有名的老社区，Main Street Unionville 保留了十九世纪的街景，咖啡馆、餐厅和小店林立。社区成熟、树木高大，又有知名的艺术高中，一直是大多伦多的热门学区。",
      "Unionville is Markham's best-known historic community. Main Street Unionville keeps its 19th-century streetscape, lined with cafés, restaurants and shops. Mature trees, an established neighbourhood and a renowned arts high school make it a long-time favourite.",
    ],
    highlights: [
      [["Main Street 老街", "Main Street Unionville"], ["保留百年历史建筑，四季都有节庆活动，周末散步首选。", "Heritage buildings and year-round festivals, a favourite weekend stroll."]],
      [["Toogood Pond 公园", "Toogood Pond Park"], ["湖边步道和大片绿地，是社区的后花园。", "Lakeside trails and open green space, the community's backyard."]],
      [["艺术与学区", "Arts & schools"], ["区内高中设有知名艺术项目，Varley 美术馆也在老街上。", "The local high school is known for its arts program, and the Varley Art Gallery sits on Main Street."]],
    ],
    homes: ["从老街附近的传统独立屋到大地块住宅，房龄跨度大，选择多。", "From traditional homes near Main Street to large-lot properties, with a wide range of ages and styles."],
    schools: { public: ["Parkview PS", "Unionville PS", "Markville SS", "Unionville HS"], catholic: ["St. John XXIII CES", "St. Matthew CES", "St. Augustine CHS"], programs: ["Unionville HS（艺术 Arts）", "Milliken Mills HS（IB）"] },
    facilities: {
      hospital: [["万锦 Markham Stouffville 医院", "Markham Stouffville Hospital", 14]],
      library: [["Unionville 图书馆", "Unionville Library", 1]],
      centre: [["Crosby 社区中心", "Crosby Community Centre", 1], ["Old Unionville Library 社区中心", "Old Unionville Library Community Centre", 1]],
      park: [["Toogood Pond Park", "Toogood Pond Park", 4], ["Crosby Park", "Crosby Park", 1], ["Monarch Park", "Monarch Park", 5]],
    },
    life: {
      go: [["Unionville GO", 6], ["Centennial GO", 6]],
      hwy: [["407", "Warden Ave", 6], ["404", "Major Mackenzie / Hwy 7", 10]],
      grocery: [["T&T 大统华", "8339 Kennedy Rd", 4], ["Fusion Supermarket", "8360 Kennedy Rd", 4], ["Foody Mart", "5221 Hwy 7", 6], ["冠业 First Choice", "7866 Kennedy Rd", 6], ["建兴 FreshWay", "3275 Hwy 7", 9], ["Winco Food Mart", "3155 Hwy 7", 9]],
      plaza: [["新旺角 New Kennedy Square", 4], ["CF Markville", 6], ["万锦市中心 Downtown Markham", 6], ["First Markham Place", 8], ["王府井 Wangfujing Mall", 9], ["太古广场 Pacific Mall", 10]],
    },
  },
  {
    slug: "wismer", zh: "Wismer", en: "Wismer", city: ["万锦", "Markham"],
    tag: ["新社区 · 近 GO", "New, near GO"],
    match: ["Wismer"], center: [43.8973, -79.2784],
    tagline: ["靠近 GO 站的新兴家庭社区", "A newer family community near the GO train"],
    intro: [
      "Wismer 位于万锦东北部，2000 年代陆续建成，房屋较新、社区规划整齐。区内有 Mount Joy GO 站，通勤多伦多市中心很方便，学校也有不错的口碑。",
      "Wismer, in north-east Markham, was built through the 2000s, so homes are newer and the community is neatly planned. Mount Joy GO Station makes commuting downtown easy, and local schools are well regarded.",
    ],
    highlights: [
      [["通勤方便", "Easy commuting"], ["Mount Joy GO 站就在社区内，坐火车直达 Union Station。", "Mount Joy GO Station is in the community, with trains straight to Union Station."]],
      [["房屋较新", "Newer homes"], ["大部分房屋是 2000 年后建造，维护成本相对低。", "Most homes were built after 2000, so upkeep tends to be lower."]],
      [["家庭友好", "Family friendly"], ["公园、操场和社区设施完善，适合年轻家庭。", "Parks, playgrounds and amenities suit young families."]],
    ],
    homes: ["较新的独立屋、半独立和联排，价格相对友好。", "Newer detached homes, semis and townhouses at relatively accessible prices."],
    schools: { public: ["Wismer PS", "John McCrae PS", "Donald Cousens PS", "Fred Varley PS", "Bur Oak SS"], catholic: ["San Lorenzo Ruiz CES", "St. Brother André CHS"], programs: ["Unionville HS（艺术 Arts）", "Milliken Mills HS（IB）"] },
    facilities: {
      hospital: [["万锦 Markham Stouffville 医院", "Markham Stouffville Hospital", 10]],
      library: [["Markham Village 图书馆", "Markham Village Library", 8]],
      centre: [["Mount Joy 社区中心", "Mount Joy Community Centre", 6], ["Centennial 社区中心", "Centennial Community Centre", 5]],
      park: [["Wismer Park", "Wismer Park", 1], ["Ross Brown Park", "Ross Brown Park", 2], ["Mount Joy Park", "Mount Joy Park", 6]],
    },
    life: {
      go: [["Mount Joy GO", 4], ["Markham GO", 6]],
      hwy: [["407", "Kennedy Rd / Markham Rd", 9], ["404", "Elgin Mills / 16th Ave", 11]],
      grocery: [["Foody Mart", "5221 Hwy 7", 6], ["Fusion Supermarket", "8360 Kennedy Rd", 10], ["T&T 大统华", "8339 Kennedy Rd", 10], ["Sunny Foodmart", "7700 Markham Rd", 11]],
      plaza: [["CF Markville", 7], ["新旺角 New Kennedy Square", 9], ["王府井 Wangfujing Mall", 12], ["万锦市中心 Downtown Markham", 12], ["First Markham Place", 14], ["太古广场 Pacific Mall", 15]],
    },
  },
  {
    slug: "rouge-woods", zh: "Rouge Woods", en: "Rouge Woods", city: ["列治文山", "Richmond Hill"],
    tag: ["IB 名校学区", "IB school zone"],
    match: ["Rouge Woods"], center: [43.8862, -79.4065],
    tagline: ["列治文山东部的热门名校社区", "A popular school-focused community in east Richmond Hill"],
    intro: [
      "Rouge Woods 位于列治文山东部，靠近 404 高速，是华人家庭非常集中的社区。周边有提供 IB 课程的知名高中和口碑很好的小学，社区安静整洁，生活配套齐全。",
      "Rouge Woods sits in east Richmond Hill near Highway 404 and is very popular with Chinese families. It is close to a well-known high school offering the IB program and highly rated elementary schools, with quiet streets and full amenities.",
    ],
    highlights: [
      [["名校学区", "Strong school zone"], ["周边高中提供 IB 课程，小学口碑好，是买家的主要考虑。", "A nearby high school offers the IB program and elementary schools are well rated, the main draw for buyers."]],
      [["交通便利", "Great access"], ["紧邻 404 高速，开车去万锦、北约克和市中心都方便。", "Right by Highway 404, with quick drives to Markham, North York and downtown."]],
      [["运动休闲", "Recreation"], ["靠近 Richmond Green 运动中心和大型公园。", "Close to Richmond Green Sports Centre and large parks."]],
    ],
    homes: ["以 1990 年代后建成的独立屋为主，也有联排。", "Mainly detached homes built from the 1990s on, plus townhouses."],
    schools: { public: ["Silver Stream PS", "Richmond Rose PS", "Redstone PS", "Bayview Hill ES", "Bayview SS", "Richmond Green SS"], catholic: ["Our Lady Help of Christians CES", "St. Joseph (Richmond Hill) CES", "Our Lady Queen of the World CA"], programs: ["Bayview SS（IB）", "Alexander Mackenzie HS（艺术 Arts）"] },
    facilities: {
      hospital: [["Mackenzie Health 列治文山医院", "Mackenzie Health Richmond Hill", 9]],
      library: [["Richmond Green 图书馆", "Richmond Green Library", 7], ["列治文山中央图书馆", "Richmond Hill Central Library", 8]],
      centre: [["Bayview Hill 社区中心及泳池", "Bayview Hill Community Centre & Pool", 5]],
      park: [["Richmond Green 运动公园", "Richmond Green Sports Park", 7], ["Headwaters Community Park", "Headwaters Community Park", 5]],
    },
    life: {
      go: [["Richmond Hill GO", 5]],
      hwy: [["404", "16th Ave / Elgin Mills", 5], ["407", "Bayview Ave", 9]],
      grocery: [["T&T 大统华", "9625 Yonge St", 8], ["T&T 大统华", "9255 Woodbine Ave", 8], ["H Mart", "9737 Yonge St", 9], ["Btrust", "9019 Bayview Ave", 9], ["建兴 FreshWay", "3275 Hwy 7", 10], ["Winco Food Mart", "3155 Hwy 7", 10]],
      plaza: [["王府井 Wangfujing Mall", 8], ["时代广场 Times Square", 9], ["Hillcrest Mall", 10], ["First Markham Place", 11]],
    },
  },
  {
    slug: "westbrook", zh: "Westbrook", en: "Westbrook", city: ["列治文山", "Richmond Hill"],
    tag: ["名校社区", "Top schools"],
    match: ["Westbrook"], center: [43.8941, -79.4563],
    tagline: ["列治文山西部安静成熟的名校社区", "A quiet, established school community in west Richmond Hill"],
    intro: [
      "Westbrook 位于列治文山西部，是成熟的高品质住宅区。社区绿树成荫、湖泊和步道环绕，周边有大多伦多排名靠前的公立高中，是重视教育的家庭的热门选择。",
      "Westbrook, in west Richmond Hill, is an established, high-quality residential area. Tree-lined streets, ponds and trails surround it, and nearby public high schools rank among the best in the GTA, which makes it a favourite for families who prioritise education.",
    ],
    highlights: [
      [["顶尖学区", "Top-ranked schools"], ["周边高中在全省排名靠前，学区是主要卖点。", "Nearby high schools rank among the province's best, the community's main selling point."]],
      [["自然环境", "Nature"], ["湖泊、绿带和步道多，环境安静。", "Ponds, green belts and trails keep it peaceful."]],
      [["成熟社区", "Established"], ["社区成熟稳定，邻里关系好。", "A stable, mature community with a strong neighbourhood feel."]],
    ],
    homes: ["以大面积独立屋为主，部分为定制豪宅。", "Mostly large detached homes, some custom-built."],
    schools: { public: ["O.M. MacKillop PS", "Silver Pines PS", "Pleasantville PS", "Alexander Mackenzie HS", "Richmond Hill HS"], catholic: ["St. Mary Immaculate CES", "Father Henri J.M. Nouwen CES", "St. Theresa of Lisieux CHS"], programs: ["Alexander Mackenzie HS（IB / 艺术 Arts）"] },
    facilities: {
      hospital: [["Mackenzie Health 列治文山医院", "Mackenzie Health Richmond Hill", 6]],
      library: [["列治文山中央图书馆", "Richmond Hill Central Library", 7]],
      centre: [["Elgin West 社区中心及泳池", "Elgin West Community Centre & Pool", 5]],
      park: [["Mill Pond Park", "Mill Pond Park", 4], ["Tollbar Park", "Tollbar Park", 5]],
    },
    life: {
      go: [["Richmond Hill GO", 7]],
      hwy: [["404", "Major Mackenzie", 11], ["407", "Bathurst / Yonge", 12]],
      grocery: [["H Mart", "9737 Yonge St", 7], ["T&T 大统华", "9625 Yonge St", 7], ["Btrust", "9019 Bayview Ave", 13]],
      plaza: [["Hillcrest Mall", 9]],
    },
  },
  {
    slug: "observatory", zh: "Observatory", en: "Observatory", city: ["列治文山", "Richmond Hill"],
    tag: ["天文台公园", "Observatory park"],
    match: ["Observatory"], center: [43.8604, -79.4226],
    tagline: ["历史天文台旁的宁静社区", "A quiet community around a historic observatory"],
    intro: [
      "Observatory 社区以 David Dunlap 天文台命名。这座 1935 年建成的天文台曾拥有加拿大最大的望远镜，如今周边大片土地成为公园和绿地，社区环境开阔安静。",
      "Observatory is named after the David Dunlap Observatory. Built in 1935, it once housed Canada's largest telescope, and the surrounding land is now parkland and open green space, giving the community a quiet, open feel.",
    ],
    highlights: [
      [["天文台公园", "Observatory park"], ["历史天文台和大片绿地就在身边，适合散步、观星和户外活动。", "A historic observatory and wide-open parkland on your doorstep, great for walks, stargazing and outdoor time."]],
      [["位置居中", "Central location"], ["靠近 Yonge 街和 Hillcrest Mall，购物、交通都方便。", "Close to Yonge Street and Hillcrest Mall for easy shopping and transit."]],
      [["新旧结合", "Old and new"], ["既有成熟老宅，也有近年新建的住宅。", "A mix of established homes and newer builds."]],
    ],
    homes: ["成熟独立屋与新建住宅并存，部分地块较大。", "Established detached homes alongside newer builds, some on larger lots."],
    schools: { public: ["Sixteenth Avenue PS", "Walter Scott PS", "Bayview SS", "Langstaff SS"], catholic: ["St. Joseph (Richmond Hill) CES", "Our Lady Queen of the World CA"], programs: ["Bayview SS（IB）", "Alexander Mackenzie HS（IB / 艺术 Arts）"] },
    facilities: {
      hospital: [["Mackenzie Health 列治文山医院", "Mackenzie Health Richmond Hill", 8]],
      library: [["列治文山中央图书馆", "Richmond Hill Central Library", 7], ["Richvale 图书馆", "Richvale Library", 8]],
      centre: [["Bayview Hill 社区中心及泳池", "Bayview Hill Community Centre & Pool", 5], ["Langstaff 社区中心", "Langstaff Community Centre", 7]],
      park: [["David Dunlap 天文台公园", "David Dunlap Observatory Park", 5], ["Bayview Hill Park", "Bayview Hill Park", 5]],
    },
    life: {
      go: [["Richmond Hill GO", 4], ["Langstaff GO", 9]],
      hwy: [["407", "Yonge / Leslie", 8], ["404", "16th Ave", 8]],
      grocery: [["T&T 大统华", "9625 Yonge St", 4], ["H Mart", "9737 Yonge St", 5], ["Btrust", "9019 Bayview Ave", 6]],
      plaza: [["Hillcrest Mall", 6], ["时代广场 Times Square", 10]],
    },
  },
  {
    slug: "bayview-hill", zh: "富豪山庄", en: "Bayview Hill", city: ["列治文山", "Richmond Hill"],
    tag: ["豪宅区", "Luxury enclave"],
    match: ["Bayview Hill"], center: [43.8686, -79.4030],
    tagline: ["大多伦多北部的顶级豪宅社区", "One of the most prestigious luxury enclaves north of Toronto"],
    intro: [
      "富豪山庄（Bayview Hill）位于列治文山东南部，以大地块、定制豪宅和优质学区闻名，是大多伦多北部最高端的住宅区之一。社区安静私密，紧邻 404 和 407 高速。",
      "Bayview Hill, in south-east Richmond Hill, is known for large lots, custom luxury homes and excellent schools, and is one of the most prestigious neighbourhoods north of Toronto. It is quiet and private, with quick access to Highways 404 and 407.",
    ],
    highlights: [
      [["定制豪宅", "Custom estates"], ["大地块上的定制豪宅为主，建筑风格多样。", "Custom luxury homes on generous lots in a variety of styles."]],
      [["顶级学区", "Top schools"], ["周边高中提供 IB 课程，小学口碑同样出色。", "A nearby high school offers the IB program, and elementary schools are equally well regarded."]],
      [["社区设施", "Amenities"], ["Bayview Hill 社区中心和泳池，周边公园、球场齐全。", "Bayview Hill Community Centre and pool, plus parks and courts nearby."]],
    ],
    homes: ["以大地块定制豪宅和大面积独立屋为主。", "Mainly custom estate homes and large detached houses on big lots."],
    schools: { public: ["Bayview Hill ES", "Doncrest PS", "Bayview SS", "Thornlea SS"], catholic: ["St. Joseph (Richmond Hill) CES", "Christ the King CES", "Our Lady Queen of the World CA", "St. Robert CHS"], programs: ["Bayview SS（IB）", "Alexander Mackenzie HS（艺术 Arts）"] },
    facilities: {
      hospital: [["Mackenzie Health 列治文山医院", "Mackenzie Health Richmond Hill", 10]],
      library: [["列治文山中央图书馆", "Richmond Hill Central Library", 9]],
      centre: [["Bayview Hill 社区中心及泳池", "Bayview Hill Community Centre & Pool", 2], ["Langstaff 社区中心", "Langstaff Community Centre", 7]],
      park: [["Bayview Hill Park", "Bayview Hill Park", 2], ["David Hamilton Park", "David Hamilton Park", 3], ["Beaver Greenway", "Beaver Greenway", 5]],
    },
    life: {
      go: [["Richmond Hill GO", 6], ["Langstaff GO", 8]],
      hwy: [["404", "Major Mackenzie / Hwy 7", 5], ["407", "Yonge / Bayview", 7]],
      grocery: [["Btrust", "9019 Bayview Ave", 5], ["T&T 大统华", "9255 Woodbine Ave", 6], ["T&T 大统华", "9625 Yonge St", 7], ["H Mart", "9737 Yonge St", 8], ["建兴 FreshWay", "3275 Hwy 7", 10], ["Winco Food Mart", "3155 Hwy 7", 10]],
      plaza: [["时代广场 Times Square", 6], ["王府井 Wangfujing Mall", 6], ["Hillcrest Mall", 7], ["First Markham Place", 11], ["万锦市中心 Downtown Markham", 12]],
    },
  },
];

export const mapUrlFor = (c) => {
  const [lat, lng] = c.center;
  return `/area/neLat=${(lat + 0.012).toFixed(3)}&neLng=${(lng + 0.02).toFixed(3)}&swLat=${(lat - 0.012).toFixed(3)}&swLng=${(lng - 0.02).toFixed(3)}&zoom=15`;
};

export default COMMUNITIES;
