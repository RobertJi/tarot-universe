-- 塔罗流派/来源
CREATE TABLE IF NOT EXISTS sources (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        text UNIQUE NOT NULL,
  name        text NOT NULL,
  name_zh     text,
  description text,
  created_at  timestamptz DEFAULT now()
);

-- 牌组（一个流派下可有多套主题）
CREATE TABLE IF NOT EXISTS decks (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id      uuid REFERENCES sources(id),
  slug           text UNIQUE NOT NULL,
  name           text NOT NULL,
  name_zh        text,
  theme          text NOT NULL CHECK (theme IN ('traditional', 'artistic', 'game')),
  description    text,
  description_zh text,
  cover_url      text,
  is_published   boolean DEFAULT false,
  sort_order     int DEFAULT 0,
  notion_page_id text,
  created_at     timestamptz DEFAULT now()
);

-- 22张大阿尔卡那（canonical，不依赖牌组）
CREATE TABLE IF NOT EXISTS arcana (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  number       int UNIQUE NOT NULL CHECK (number >= 0 AND number <= 21),
  slug         text UNIQUE NOT NULL,
  name         text NOT NULL,
  name_zh      text NOT NULL,
  keywords     text[],
  element      text,
  astrology    text,
  upright_zh   text,
  reversed_zh  text,
  summary_zh   text,
  notion_page_id text,
  created_at   timestamptz DEFAULT now()
);

-- 具体牌（arcana 在某 deck 中的实现）
CREATE TABLE IF NOT EXISTS cards (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  deck_id       uuid REFERENCES decks(id) ON DELETE CASCADE,
  arcana_id     uuid REFERENCES arcana(id),
  image_url     text,
  character_ref text,
  notes_zh      text,
  notion_page_id text,
  created_at    timestamptz DEFAULT now(),
  UNIQUE (deck_id, arcana_id)
);

-- 启用 RLS（行级安全），默认只读
ALTER TABLE sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE decks ENABLE ROW LEVEL SECURITY;
ALTER TABLE arcana ENABLE ROW LEVEL SECURITY;
ALTER TABLE cards ENABLE ROW LEVEL SECURITY;

-- 公开读取策略
CREATE POLICY "public read sources" ON sources FOR SELECT USING (true);
CREATE POLICY "public read decks" ON decks FOR SELECT USING (true);
CREATE POLICY "public read arcana" ON arcana FOR SELECT USING (true);
CREATE POLICY "public read cards" ON cards FOR SELECT USING (true);
