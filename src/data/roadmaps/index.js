import frontend from "./frontend.json";
import backend from "./backend.json";
import mobile from "./mobile.json";
import aiMl from "./ai-ml.json";
import devops from "./devops.json";
import dataScience from "./data-science.json";
import cybersecurity from "./cybersecurity.json";
import game from "./game.json";
import cloud from "./cloud.json";

/**
 * كل الخرائط مجمّعة بمفتاح معرّف المجال.
 * لإضافة مجال جديد: أضف ملف JSON هنا وقم بتسجيله في هذا الكائن.
 */
export const roadmaps = {
  frontend,
  backend,
  mobile,
  "ai-ml": aiMl,
  devops,
  "data-science": dataScience,
  cybersecurity,
  game,
  cloud,
};

/** الحصول على خريطة طريق حسب معرّف المجال */
export const getRoadmapById = (id) => roadmaps[id] || null;
