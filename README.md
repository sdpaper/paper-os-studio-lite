# Paper OS Studio Lite

종이살롱 고객을 위한 청첩장 평량 및 우편요금 계산 도구입니다.

## Stack

- React
- Vite
- TypeScript
- Tailwind CSS
- Lucide Icons

## Development

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
```

## Paper OS Engine

`src/engine`은 UI와 분리된 계산 계층입니다. `calculateWeight`, `calculateThickness`, `calculatePostage`, `calculateRecommendation` API를 독립적으로 사용할 수 있습니다.
