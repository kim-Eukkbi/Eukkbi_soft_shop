// The words of the page of samples: ja, ko, en. Materials, shine, lengths and edges are called as in the tool
// (unity/Editor/EasyTightsText.cs). Nothing that is not on sale yet stands here: anybody can open this file.
// KEY = ROW_SAMPLE: the name; KEY_n: the big number over it; KEY_d: the line under it.
window.GALLERY_WORDS = (function () {
  var w = {
    title: ["タイツ見本 | Easy Tights Maker", "타이즈 견본 | Easy Tights Maker", "Tights samples | Easy Tights Maker"],
    kind: ["タイツ見本", "타이즈 견본", "Samples"],
    buy: ["BOOTHで見る", "BOOTH에서 보기", "See it on BOOTH"],
    head: ["ぐるっと回して<br>見くらべて", "빙 돌려서<br>비교해 보세요", "Give them<br>a spin"],
    turn: ["ドラッグで回せます", "끌면 돌아가요", "Drag to turn"],

    kind_h: ["素材", "재질", "Material"],
    kind_sheer: ["薄手ストッキング", "얇은 스타킹", "Sheer stockings"],
    kind_sheer_d: ["肌が透ける。これは30D", "살이 비쳐요. 이건 30D", "The skin shows through. This is 30D"],
    kind_thick: ["厚手ストッキング", "두꺼운 스타킹", "Thick stockings"],
    kind_thick_d: ["ほとんど透けない110D", "거의 안 비치는 110D", "Almost nothing shows at 110D"],
    kind_latex: ["ラテックス", "라텍스", "Latex"],
    kind_latex_d: ["回すとツヤが脚の上を流れる", "돌리면 윤기가 다리를 따라 흘러요", "Turn it and the shine slides along the leg"],
    kind_net: ["網タイツ", "망사 스타킹", "Fishnet"],
    kind_net_d: ["結び目は小さな花の形。つま先まで網", "매듭마다 작은 꽃 모양, 발끝까지 그물이에요", "A tiny flower on every knot, and net right down to the toes"],
    kind_fabric: ["レオタード生地", "레오타드 원단", "Leotard fabric"],
    kind_fabric_d: ["水着のような、透けない生地", "수영복처럼 안 비치는 천이에요", "Swimsuit cloth, not see-through at all"],
    kind_own: ["手持ちのストッキング", "갖고 있는 스타킹", "Stockings you own"],
    kind_own_d: ["柄はそのまま、脚に合わせて作り直す", "무늬는 그대로, 다리에 맞게 다시 만들어요", "Same pattern, remade to fit the legs"],

    denier_h: ["デニール", "데니어", "Denier"],
    denier_p: ["数字が小さいほど薄く、肌が透けます。", "숫자가 작을수록 얇아서 살이 더 비쳐요.", "The lower the number, the more skin shows."],

    shine_h: ["ツヤ", "윤기", "Shine"],
    shine_sheer0: ["マット", "매트", "Matte"], shine_sheer50: ["ひかえめ", "은은하게", "Soft"], shine_sheer100: ["つやつや", "반들반들", "Glossy"],
    shine_sheer0_d: ["ストッキング", "스타킹", "Stockings"], shine_sheer50_d: ["ストッキング", "스타킹", "Stockings"], shine_sheer100_d: ["ストッキング", "스타킹", "Stockings"],
    shine_fabric0: ["マット", "매트", "Matte"], shine_fabric50: ["ひかえめ", "은은하게", "Soft"], shine_fabric100: ["つやつや", "반들반들", "Glossy"],
    shine_fabric0_d: ["レオタード生地", "레오타드 원단", "Leotard fabric"], shine_fabric50_d: ["レオタード生地", "레오타드 원단", "Leotard fabric"], shine_fabric100_d: ["レオタード生地", "레오타드 원단", "Leotard fabric"],
    shine_latex10: ["ひかえめ", "은은하게", "Soft"], shine_latex50: ["ほどよく", "적당히", "Medium"], shine_latex100: ["つやつや", "반들반들", "Glossy"],
    shine_latex10_d: ["ラテックス", "라텍스", "Latex"], shine_latex50_d: ["ラテックス", "라텍스", "Latex"], shine_latex100_d: ["ラテックス", "라텍스", "Latex"],

    colour_h: ["色", "색", "Colour"],
    colour_p: ["よく使う9色はワンクリック。ほかの色も自由に選べます。", "자주 쓰는 아홉 가지는 클릭 한 번이면 돼요. 다른 색도 마음대로 고를 수 있어요.", "Nine everyday colours are one click away, and you can pick any other."],
    colour_tab: ["薄手 30D", "얇은 30D", "Sheer 30D"], colour_thick_tab: ["厚手 110D", "두꺼운 110D", "Thick 110D"], colour_fabric_tab: ["レオタード生地", "레오타드 원단", "Leotard fabric"], colour_latex_tab: ["ラテックス", "라텍스", "Latex"],

    length_h: ["長さ", "길이", "Length"],
    length_p: ["ふちをドラッグした所までが長さになります。左右で変えても大丈夫。", "끝단을 끌어다 놓은 데까지가 길이예요. 양쪽을 다르게 해도 돼요.", "Drag the edge and that's how long they are. The two legs don't have to match."],
    length_sock: ["ソックス", "양말", "Socks"], length_knee: ["ニーハイ", "니하이", "Knee-highs"], length_over: ["ひざ上", "무릎 위", "Over the knee"],
    length_thigh: ["サイハイ", "사이하이", "Thigh-highs"], length_warmer: ["レッグウォーマー", "레그워머", "Leg warmers"], length_two: ["左右ちがい", "짝짝이", "One of each"],

    hole_h: ["網目の大きさ", "그물 크기", "Mesh size"],
    hole_p: ["0.8〜4cmの間を1mm刻みで変えられます。糸の太さも別に調整できます。", "0.8~4 cm 사이에서 1 mm씩 바꿀 수 있어요. 실 굵기도 따로 조절돼요.", "Anywhere from 0.8 to 4 cm, a millimetre at a time. The yarn's thickness has its own slider."],

    arms_h: ["腕・手", "팔과 손", "Arms and hands"],
    arms_p: ["素材は脚と同じです。網も指先まで続きます。", "재질은 다리와 똑같아요. 망사도 손끝까지 이어져요.", "Same materials as the legs. The fishnet goes right to the fingertips too."],
    arms_p_soon: ["素材は脚と同じです。", "재질은 다리와 똑같아요.", "Same materials as the legs."],
    arms_tab: ["素材", "재질", "Material"], arms_length_tab: ["長さ", "길이", "Length"],
    arms_sheer: ["薄手 30D", "얇은 30D", "Sheer 30D"], arms_thick: ["厚手 110D", "두꺼운 110D", "Thick 110D"], arms_fabric: ["レオタード生地", "레오타드 원단", "Leotard fabric"],
    arms_latex: ["ラテックス", "라텍스", "Latex"], arms_net: ["網", "망사", "Fishnet"],
    arms_length_glove: ["グローブ", "장갑", "Gloves"], arms_length_long: ["ロンググローブ", "롱 장갑", "Long gloves"], arms_length_sleeve: ["アームカバー", "팔토시", "Arm sleeves"],
    arms_length_half: ["ひじ下", "팔꿈치 아래", "Below the elbow"],

    neck_h: ["首・肩まわり", "목과 어깨", "Neck and shoulders"],
    neck_p: ["全身タイツやハイレグの、首と肩の部分です。首のふちもドラッグで好きな高さにできます。", "전신 타이즈와 하이레그의 목과 어깨 부분이에요. 목 끝단도 끌어서 원하는 높이로 맞출 수 있어요.", "The top of a bodysuit or high-leg. Drag the neck edge to the height you like."],
    neck_tab: ["首の高さ", "목 높이", "Neck height"], neck_sleeve_tab: ["肩", "어깨", "Shoulders"], neck_kind_tab: ["素材", "재질", "Material"],
    neck_low: ["首の付け根", "목 밑동", "Base of the neck"], neck_mid: ["首の中ほど", "목 중간", "Halfway up"], neck_tall: ["あごの下", "턱 밑", "Under the chin"],
    neck_sleeve_none: ["ノースリーブ", "민소매", "Sleeveless"], neck_sleeve_some: ["そで付き", "소매 있음", "With sleeves"], neck_sleeve_some_d: ["短いそでにも、腕までの長さにもできます", "짧은 소매도, 팔까지 이어지는 소매도 돼요", "Short sleeves, or on down the arms"],
    neck_kind_sheer: ["薄手 30D", "얇은 30D", "Sheer 30D"], neck_kind_net: ["網", "망사", "Fishnet"], neck_kind_fabric: ["レオタード生地", "레오타드 원단", "Leotard fabric"], neck_kind_latex: ["ラテックス", "라텍스", "Latex"],

    high_h: ["ハイレグ", "하이레그", "High-leg"],
    high_p: ["スライダーで切れ込みを変えてみてください。ツールにも同じものがあります。写真はミルティナに薄手ストッキングとラテックスを重ねばきさせたものです。", "슬라이더를 움직여서 파임을 바꿔 보세요. 도구에도 똑같은 게 있어요. 사진은 밀티나에게 얇은 스타킹과 라텍스를 겹쳐 입힌 모습이에요.", "Drag the sliders to change the cut. The tool has the same ones. The photos show Milltina in latex over sheer stockings."],
    high_side: ["横の高さ", "옆 높이", "Side height"], high_curve: ["前のカーブ", "앞 곡선", "Front curve"], high_both: ["左右", "좌우", "Both sides"], high_one: ["片側", "한쪽", "One side"],

    own_h: ["手持ちのストッキング", "갖고 있는 스타킹", "Stockings you own"],
    own_p: ["BOOTHなどで買ったストッキングも取り込めます。プレハブを入れるだけです。", "부스 등에서 산 스타킹도 가져올 수 있어요. 프리팹만 넣으면 돼요.", "You can bring in stockings you bought on BOOTH or elsewhere. Just drop in the prefab."],
    own_material: ["素材", "재질", "Material"], own_material_d: ["元のマテリアルのまま", "원래 머티리얼 그대로", "Stays the original"],
    own_edge: ["ふちの仕上げ", "끝단 마감", "Edges"], own_edge_d: ["テクスチャで描かれたレースやウエストのゴムはそのまま。立体のフリルは付きません", "텍스처로 그린 레이스나 허리 밴드는 그대로. 입체 프릴은 빠져요", "Lace and waistbands drawn in the texture stay. 3D frills don't come along"],
    own_shape: ["形", "모양", "Shape"], own_shape_d: ["アバターの脚に合わせて作り直し", "아바타 다리에 맞게 새로", "Made anew for your avatar's legs"],
    own_sample: ["当店のしましまソックス", "저희 줄무늬 양말", "Our own striped socks"],

    about_h: ["見本について", "견본 안내", "About the samples"],
    about_p: ["写真はすべて、Easy Tights Maker で作ったタイツを着けたミルティナ（DOLOS_VRChat）です。色や透け感は、アバターやワールドの照明で少し変わります。ミルティナと見本のしましまソックス、ほかのショップのストッキングは商品に入っていません。", "사진은 전부 이지 타이즈 메이커로 만든 타이즈를 입은 밀티나(DOLOS_VRChat)예요. 색이나 비침은 아바타와 월드 조명에 따라 조금 달라 보여요. 밀티나와 견본 속 줄무늬 양말, 다른 샵의 스타킹은 상품에 들어 있지 않아요.", "Every photo shows Milltina (DOLOS_VRChat) in tights made with Easy Tights Maker. Colour and sheerness change a little with your avatar and the world's lighting. Milltina, the striped socks in the samples and stockings from other shops aren't included."],
    need_h: ["使うのに必要なもの", "쓸 때 필요한 것", "What you need"],
    need_p: ["Unity 2022.3 と、VRChat Creator Companion で入れる Modular Avatar、lilToon。PC版 VRChat 向けです。", "Unity 2022.3, 그리고 VRChat Creator Companion으로 넣는 Modular Avatar와 lilToon이에요. PC판 VRChat용이에요.", "Unity 2022.3, plus Modular Avatar and lilToon from the VRChat Creator Companion. For VRChat on PC."],
    none: ["見本の写真を読み込めませんでした。ページを開き直してみてください。", "견본 사진을 불러오지 못했어요. 페이지를 새로 고쳐 보세요.", "The sample photos didn't load. Try refreshing the page."]
  };
  [5, 10, 20, 30, 40, 60, 80, 110].forEach(function (d) { w["denier_" + d + "_n"] = [d + "<small>D</small>", d + "<small>D</small>", d + "<small>D</small>"]; });
  [["10", "1"], ["15", "1.5"], ["20", "2"], ["30", "3"]].forEach(function (h) { var t = h[1] + "<small>cm</small>"; w["hole_" + h[0] + "_n"] = [t, t, t]; });
  var colours = { black: ["黒", "검정", "Black"], grey: ["グレー", "회색", "Grey"], white: ["白", "흰색", "White"], brown: ["ブラウン", "갈색", "Brown"], tan: ["濃いベージュ", "진한 베이지", "Tan"], beige: ["ベージュ", "베이지", "Beige"], navy: ["ネイビー", "남색", "Navy"], pink: ["ピンク", "분홍", "Pink"], wine: ["ワインレッド", "와인색", "Wine red"] };
  Object.keys(colours).forEach(function (c) { ["colour", "colour_thick", "colour_fabric", "colour_latex"].forEach(function (r) { w[r + "_" + c] = colours[c]; }); });
  w.rows = [
    { id: "kind", sets: ["kind"], field: "field", big: true },
    { id: "denier", sets: ["denier"], field: "sand" },
    { id: "colour", sets: ["colour", "colour_thick", "colour_fabric", "colour_latex"], field: "pale" },
    { id: "shine", sets: ["shine"], field: "field" },
    { id: "length", sets: ["length"], field: "sand" },
    { id: "hole", sets: ["hole"], field: "field" },
    { id: "arms", sets: ["arms", "arms_length"], field: "sand", form: "arms" },
    { id: "neck", sets: ["neck", "neck_sleeve", "neck_kind"], field: "pale", form: "bust" },
    { id: "high", sets: ["high"], field: "field", form: "hips", play: true },
    { id: "own", sets: ["own"], field: "pale", beside: ["own_material", "own_edge", "own_shape"] }
  ];
  return w;
})();
