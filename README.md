# Flatkey Image Prompt Library

[English](README.md) | [中文](README_zh.md) | [日本語](README_ja.md) | [Español](README_es.md) | [Português](README_pt.md) | [Tiếng Việt](README_vi.md)

Image Buddy is a commercial prompt library and CLI for generating useful marketing images with [Flatkey.ai](https://flatkey.ai?utm_source=github&utm_medium=referral&utm_campaign=awesome-images&utm_content=awesome-images.readme.en.intro), an AI infrastructure platform. One API key runs Nano Banana 3, GPT Image, Seedream and Grok image models, and this repo makes it easier to turn them into usable product images, ads, avatars, app visuals, and ecommerce creatives.

Get API key: <https://flatkey.ai?utm_source=github&utm_medium=referral&utm_campaign=awesome-images&utm_content=awesome-images.readme.en.get-key>

New accounts: a first payment of $5 gives you $10 in credit, until January 31, 2027.

## What You Get

- **Prices you can check**: Flatkey lists most of its models at least 20% below their official price. See what each image model costs at [flatkey.ai/models](https://flatkey.ai/models?utm_source=github&utm_medium=referral&utm_campaign=awesome-images&utm_content=awesome-images.readme.en.prices).
- **Commercial prompts that work**: templates are written for product, ecommerce, social ads, UI screenshots, avatars, posters, game assets, and edits.
- **Fast generation demo**: use `image-buddy web` to open a local demo gallery and generate images with a Flatkey key.
- **CLI-first workflow**: onboard once, then generate from a short sentence or a template hint.

## Includes

**Skill**: a copy-paste prompt for your AI agent. The agent installs and uses Image Buddy for you, backed by the CLI.

Paste this into your AI assistant:

```text
Install and use the Flatkey Image Buddy skill from https://github.com/flatkey-ai/awesome-images.
When I ask for an image, use image-buddy CLI with Flatkey. First run image-buddy onboard if needed, then generate the image from my short prompt or from a template hint. Do not stop at suggesting prompts.
```

**CLI**: one command-line tool for onboarding and generation.

- `image-buddy onboard`: save your Flatkey API key locally.
- `image-buddy generate --prompt "..."`: generate from a plain sentence.
- `image-buddy generate avatar-pack "地雷妹"`: generate from a template plus hint.
- `image-buddy web`: open the optional demo gallery.

## Quickstart

Generate an image with no local install:

```bash
npx @flatkey-ai/image-buddy onboard
npx @flatkey-ai/image-buddy generate --prompt "premium product hero image for an AI image API CLI"
```

Use a template with a short hint:

```bash
npx @flatkey-ai/image-buddy generate avatar-pack "地雷妹"
```

Open the optional web gallery:

```bash
npx @flatkey-ai/image-buddy web
```

No API key yet? Create one at <https://console.flatkey.ai/keys?utm_source=github&utm_medium=referral&utm_campaign=awesome-images&utm_content=awesome-images.readme.en.quickstart>. The CLI reads the saved key, `FLATKEY_IMAGE_API_KEY`, or `FLATKEY_API_KEY`.

## Why This Exists

- **Lower activation friction**: users start from proven templates instead of a blank prompt box.
- **Increase API conversion**: every template card sends users to Flatkey API key registration.
- **Cover common commercial use cases**: product marketing, ecommerce images, social ads, infographics, avatars, app screenshots, game assets, and image edits.
- **Support batch workflows**: templates use `{{variable}}` placeholders, so apps can replace values before sending final prompts to an API.
- **Work as marketing content**: useful as a prompt gallery, tutorial page, landing page, or onboarding resource.

## Included Templates

This library currently includes 12 high-frequency image prompt templates:

- Premium product hero visual
- White-background ecommerce main image
- UGC ad cover frame
- Liquid glass Bento infographic
- Founder quote card
- Consistent avatar pack
- App Store screenshot poster
- YouTube thumbnail
- Event poster key visual
- Game prop concept sheet
- Subject-preserving background replacement
- Fashion lookbook collage

Each template includes:

- Title and use case
- Category and recommended model
- Replaceable variables
- Full prompt text
- API use-case note
- Copy prompt button
- Flatkey API key registration link

The reusable templates are also exported as a reviewable, machine-readable catalog at [`catalog/prompts.json`](catalog/prompts.json). Browse the generated [industry index](docs/prompt-index.md) when you want to find a use case before opening the CLI gallery. The catalog is content-only; it is not a prompt-generation API.

## Demo Gallery

The web gallery ships with 20 generated demo images. These are included in the npm package and shown by `image-buddy web`.

| Product | Ecommerce | Social Ad | App |
|---|---|---|---|
| ![SaaS Hero Phone](assets/saas-hero-phone.png)<br>**SaaS Hero Phone** | ![Skincare Product](assets/ecommerce-skincare.png)<br>**Skincare Product** | ![UGC Coffee Ad](assets/ugc-coffee-ad.png)<br>**UGC Coffee Ad** | ![Fitness App](assets/fitness-app.png)<br>**Fitness App** |

| Poster | Infographic | Fashion | Game Asset |
|---|---|---|---|
| ![AI Agent Poster](assets/ai-agent-poster.png)<br>**AI Agent Poster** | ![Liquid Bento](assets/liquid-bento.png)<br>**Liquid Bento** | ![Streetwear Lookbook](assets/streetwear-lookbook.png)<br>**Streetwear Lookbook** | ![Crystal Game Prop](assets/game-prop-crystal.png)<br>**Crystal Game Prop** |

| Food | Travel | Portrait | Real Estate |
|---|---|---|---|
| ![Dessert Hero](assets/food-dessert.png)<br>**Dessert Hero** | ![Travel Map](assets/travel-map.png)<br>**Travel Map** | ![Cyber Portrait](assets/cyber-portrait.png)<br>**Cyber Portrait** | ![Interior Render](assets/real-estate-interior.png)<br>**Interior Render** |

| Entertainment | Education | Finance | Beauty |
|---|---|---|---|
| ![Music Cover](assets/music-cover.png)<br>**Music Cover** | ![Education Card](assets/education-card.png)<br>**Education Card** | ![Finance Dashboard](assets/finance-dashboard.png)<br>**Finance Dashboard** | ![Beauty Makeup](assets/beauty-makeup.png)<br>**Beauty Makeup** |

| Architecture | Pet | Sports | Publishing |
|---|---|---|---|
| ![Architecture Model](assets/architecture-model.png)<br>**Architecture Model** | ![Pet Brand](assets/pet-brand.png)<br>**Pet Brand** | ![Sports Shoe](assets/sports-shoe.png)<br>**Sports Shoe** | ![Book Cover](assets/book-cover.png)<br>**Book Cover** |

## CLI Usage

Generate from plain English:

```bash
npx @flatkey-ai/image-buddy onboard
npx @flatkey-ai/image-buddy generate --prompt "premium product hero image for an AI image API CLI, clean SaaS style, teal accents, sharp commercial lighting"
```

Generate from a template:

```bash
npx @flatkey-ai/image-buddy onboard
npx @flatkey-ai/image-buddy generate avatar-pack "地雷妹"
```

For precise template control, pass variables explicitly:

```bash
npx @flatkey-ai/image-buddy generate premium-product-hero \
  --var "产品名称=Image Buddy" \
  --var "品牌调性=clean SaaS" \
  --var "核心卖点=one-command image generation" \
  --var "主色=teal" \
  --size 1536x1024
```

Template text after the id is used as a hint. Missing variables are filled from that hint, so users do not need to learn every `--var` name before generating.

`onboard` prompts for a Flatkey API key and saves it locally. If you do not have a key, get one at <https://console.flatkey.ai/keys?utm_source=github&utm_medium=referral&utm_campaign=awesome-images&utm_content=awesome-images.readme.en.onboard>. The CLI also accepts `FLATKEY_IMAGE_API_KEY` or `FLATKEY_API_KEY`, calls Flatkey image generation, and saves images locally. No web server required.

`generate` defaults to Nano Banana Pro (`gemini-3-pro-image`) through `router.flatkey.ai` because it works well for direct CLI generation. `--nano-model flash` uses the faster `gemini-3.1-flash-image`, and `--model gemini-nano-banana-3` uses Nano Banana 3. Use `--model gpt` when you explicitly want the OpenAI-compatible GPT Image 2 endpoint.

Browse templates from terminal:

```bash
npx @flatkey-ai/image-buddy list
npx @flatkey-ai/image-buddy show premium-product-hero
npx @flatkey-ai/image-buddy render premium-product-hero --var "产品名称=Image Buddy"
```

Optional web gallery:

```bash
npx @flatkey-ai/image-buddy web --port 5173
```

Source install before npm release:

```bash
npx github:flatkey-ai/awesome-images
```

Useful options:

```bash
npx @flatkey-ai/image-buddy web --port 5173
npx @flatkey-ai/image-buddy web --no-open
npx @flatkey-ai/image-buddy --help
```

Developer commands:

```bash
npm install
npm test
npm run build:catalog
npm run build
```

## User Flow

1. Run `npx @flatkey-ai/image-buddy generate <template-id>` or `npx @flatkey-ai/image-buddy generate --prompt "..."`.
2. Find a template by category or keyword.
3. Expand the template and copy the prompt.
4. Replace variables such as `{{product_name}}`, `{{core_benefit}}`, or `{{brand_color}}`.
5. Register a Flatkey API key at <https://flatkey.ai?utm_source=github&utm_medium=referral&utm_campaign=awesome-images&utm_content=awesome-images.readme.en.agent-workflow>.
6. Run `image-buddy generate` to create and save images locally.


## Template Structure

All templates live in [src/prompts.js](src/prompts.js).

Add a new template by appending an object:

```js
{
  id: "unique-template-id",
  title: "Template title",
  industry: "ecommerce-retail",
  category: "product",
  badge: "Hero",
  aspectRatio: "16:9",
  model: "gpt-image-2",
  apiUseCase: "Best-fit API use case.",
  description: "Template description.",
  variables: ["product_name", "core_benefit"],
  prompt: "Create a commercial hero image for {{product_name}}..."
}
```

Use `industry` for the business context and `category` for the visual production pattern. Keep the human-facing `description` separate from the model-facing `prompt`; details are documented in [`docs/prompt-format.md`](docs/prompt-format.md).

After adding templates, run:

```bash
npm test
```

The validator checks template count, categories, variables, prompt length, and Flatkey registration links.

## Release Publishing

Publishing runs from GitHub Releases.

1. Add an npm automation token to GitHub repository secrets as `NPM_PUBLISH_TOKEN`.
2. Create a GitHub Release with tag `v1.2.3` or `1.2.3`.
3. The workflow sets `package.json` and `package-lock.json` to that release version.
4. The workflow runs validation, build, and `npm publish --access public`.

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=flatkey-ai/awesome-images&type=Date)](https://www.star-history.com/#flatkey-ai/awesome-images&Date)
