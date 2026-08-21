import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "人类食物喂食";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "human_food",
    description: "人类食物喂食：按参数返回明确建议（宠物健康请以兽医为准）。",
    parameters: {"food":{"type":"string","description":"人类食物：米饭/瘦肉/剩菜/炸鸡/罐头，默认米饭"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const food = a.food || "米饭";
  const t = {
    "米饭/面条": "可以少量（别加盐油）", "瘦肉/鸡蛋": "可以（白水煮，去盐）", "人类剩菜": "不行（高盐高油调味料）", "炸鸡烧烤": "不行（高脂胰腺炎风险）", "罐头": "猫可专用罐头，人罐头不行",
  }[food] || "天然清淡即可";
  return { output: { food, result: t, note: "喂人类食物原则：白水煮无调味、蛋白优先、脂肪控制。餐桌剩饭高盐高油是胰腺炎常见诱因。" } };
})(args),
  }));
}

export { apply, inject, name };
