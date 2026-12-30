# Thu Viện Prompt Tạo Ảnh Flatkey

[English](README.md) | [中文](README_zh.md) | [日本語](README_ja.md) | [Español](README_es.md) | [Português](README_pt.md) | [Tiếng Việt](README_vi.md)

Image Buddy là thư viện prompt và CLI để tạo ảnh marketing dùng được ngay với [Flatkey.ai](https://flatkey.ai?utm_source=github&utm_medium=referral&utm_campaign=awesome-images&utm_content=awesome-images.readme.vi.intro), một nền tảng hạ tầng AI. Chỉ cần một API key là dùng được các model ảnh Nano Banana 3, GPT Image, Seedream và Grok. Có sẵn mẫu cho ảnh sản phẩm, quảng cáo, avatar, ứng dụng và thương mại điện tử: sao chép prompt, thay biến rồi tạo ảnh.

Lấy API key: <https://flatkey.ai?utm_source=github&utm_medium=referral&utm_campaign=awesome-images&utm_content=awesome-images.readme.vi.get-key>

Tài khoản mới: lần nạp đầu tiên 5 USD thành 10 USD credit, đến hết ngày 31/01/2027.

## Giá Trị

- **Giảm rào cản kích hoạt**: người dùng bắt đầu từ mẫu đã có sẵn, không phải từ ô prompt trống.
- **Tăng chuyển đổi API**: mỗi thẻ mẫu đều dẫn người dùng đến trang đăng ký Flatkey API key.
- **Bao phủ nhiều nhu cầu thương mại**: marketing sản phẩm, ảnh ecommerce, quảng cáo mạng xã hội, infographic, avatar, ảnh chụp màn hình app, game assets và chỉnh sửa ảnh.
- **Hỗ trợ quy trình hàng loạt**: mẫu dùng placeholder `{{variable}}`, dễ thay giá trị trước khi gửi prompt cuối cùng đến API.
- **Dùng được cho marketing content**: phù hợp làm prompt gallery, trang hướng dẫn, landing page hoặc tài liệu onboarding.

## Mẫu Có Sẵn

Thư viện hiện có 12 mẫu prompt tạo ảnh phổ biến:

- Visual hero sản phẩm cao cấp
- Ảnh chính ecommerce nền trắng
- Khung bìa quảng cáo UGC
- Infographic Bento liquid glass
- Thẻ trích dẫn founder
- Bộ avatar đồng nhất phong cách
- Poster screenshot App Store
- Thumbnail YouTube
- Key visual poster sự kiện
- Concept sheet đạo cụ game
- Thay nền nhưng giữ nguyên chủ thể
- Collage Lookbook thời trang

Mỗi mẫu gồm:

- Tiêu đề và trường hợp sử dụng
- Danh mục và model đề xuất
- Biến có thể thay thế
- Nội dung prompt đầy đủ
- Ghi chú dùng API
- Nút sao chép prompt
- Link đăng ký Flatkey API key

## Dùng CLI

Tạo ảnh trực tiếp bằng CLI:

```bash
npx @flatkey-ai/image-buddy onboard
npx @flatkey-ai/image-buddy generate premium-product-hero \
  --var "产品名称=Image Buddy" \
  --var "品牌调性=clean SaaS" \
  --var "核心卖点=one-command image generation" \
  --var "主色=teal"
```

`onboard` yêu cầu nhập Flatkey API key và lưu cục bộ. Nếu chưa có key, lấy tại <https://console.flatkey.ai/keys?utm_source=github&utm_medium=referral&utm_campaign=awesome-images&utm_content=awesome-images.readme.vi.onboard>. CLI cũng đọc `FLATKEY_IMAGE_API_KEY` hoặc `FLATKEY_API_KEY`, gọi Flatkey image API và lưu ảnh vào máy. Mặc định không khởi động web.

`generate` mặc định dùng Nano Banana qua `router.flatkey.ai`. Muốn dùng Nano Banana 3, thêm `--model gemini-nano-banana-3`. Chỉ dùng `--model gpt` khi cần endpoint GPT Image 2 tương thích OpenAI.

Cài từ source trước khi có npm release:

```bash
npx github:flatkey-ai/awesome-images
```

Tùy chọn hữu ích:

```bash
npx @flatkey-ai/image-buddy web --port 5173
npx @flatkey-ai/image-buddy web --no-open
npx @flatkey-ai/image-buddy --help
```

Lệnh dành cho developer:

```bash
npm install
npm test
npm run build
```

## Luồng Người Dùng

1. Chạy `npx @flatkey-ai/image-buddy generate <template-id>` hoặc `npx @flatkey-ai/image-buddy generate --prompt "..."`.
2. Tìm mẫu theo danh mục hoặc từ khóa.
3. Mở mẫu và sao chép prompt.
4. Thay các biến như `{{product_name}}`, `{{core_benefit}}` hoặc `{{brand_color}}`.
5. Đăng ký Flatkey API key tại <https://flatkey.ai?utm_source=github&utm_medium=referral&utm_campaign=awesome-images&utm_content=awesome-images.readme.vi.agent-workflow>.
6. Gọi API tạo ảnh tương thích OpenAI của Flatkey để tạo ảnh.


## Cấu Trúc Mẫu

Tất cả mẫu nằm trong [src/prompts.js](src/prompts.js).

Thêm mẫu mới bằng cách thêm object:

```js
{
  id: "unique-template-id",
  title: "Template title",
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

Sau khi thêm, chạy:

```bash
npm test
```

Validator kiểm tra số lượng mẫu, danh mục, biến, độ dài prompt và link đăng ký Flatkey.

## Publish Bằng Release

Việc publish chạy từ GitHub Releases.

1. Thêm npm automation token vào GitHub repository secrets với tên `NPM_PUBLISH_TOKEN`.
2. Tạo GitHub Release với tag `v1.2.3` hoặc `1.2.3`.
3. Workflow đặt `package.json` và `package-lock.json` theo version của release.
4. Workflow chạy validate, build và `npm publish --access public`.

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=flatkey-ai/awesome-images&type=Date)](https://www.star-history.com/#flatkey-ai/awesome-images&Date)
