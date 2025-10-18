# Cách thêm AWS Components mới

## Tổng quan
Với hệ thống config JSON mới, việc thêm/sửa/xóa AWS components đã trở nên dễ dàng hơn rất nhiều. Bạn chỉ cần chỉnh sửa file `src/config/components.json` mà không cần động vào code.

## Cách thêm component mới

### Bước 1: Mở file config
Mở file `src/config/components.json`

### Bước 2: Thêm component mới vào array `awsComponents`

```json
{
  "id": "ec2",
  "name": "EC2 Instance",
  "displayName": "🖥️ EC2 Instance",
  "emoji": "🖥️",
  "description": "Virtual compute environment",
  "category": "compute",
  "style": {
    "backgroundColor": "#ff6b35",
    "color": "#2d3748",
    "border": "2px solid #ff4500",
    "borderRadius": "8px",
    "padding": "10px",
    "fontSize": "14px",
    "fontWeight": "bold",
    "textAlign": "center",
    "cursor": "grab"
  },
  "nodeStyle": {
    "backgroundColor": "#fff",
    "color": "#2d3748",
    "fontSize": "14px",
    "fontWeight": "bold",
    "border": "2px solid #ff4500",
    "borderRadius": "8px",
    "padding": "10px"
  },
  "dragColor": "#ff4500"
}
```

### Bước 3: Save và test
- Lưu file và khởi động lại ứng dụng với `npm run dev`
- Component mới sẽ xuất hiện tự động trong cả hai view (Main View và Test View)

## Cách sửa component hiện có

### Thay đổi màu sắc
Chỉnh sửa các thuộc tính `dragColor`, `style.backgroundColor`, `style.border`, `nodeStyle.border` trong component tương ứng.

### Thay đổi icon/emoji
Chỉnh sửa thuộc tính `emoji` và `displayName`.

### Thay đổi tên hiển thị
Chỉnh sửa `name` và `displayName`.

## Cách xóa component

Đơn giản chỉ cần xóa object tương ứng khỏi array `awsComponents` trong file config.

## Ví dụ thêm nhiều components cùng lúc

```json
{
  "awsComponents": [
    // ... existing components ...
    {
      "id": "dynamodb",
      "name": "DynamoDB",
      "displayName": "📊 DynamoDB",
      "emoji": "📊",
      "description": "NoSQL database service",
      "category": "database",
      "style": {
        "backgroundColor": "#e6ffe6",
        "color": "#2d3748",
        "border": "2px solid #00c851",
        "borderRadius": "8px",
        "padding": "10px",
        "fontSize": "14px",
        "fontWeight": "bold",
        "textAlign": "center",
        "cursor": "grab"
      },
      "nodeStyle": {
        "backgroundColor": "#fff",
        "color": "#2d3748",
        "fontSize": "14px",
        "fontWeight": "bold",
        "border": "2px solid #00c851",
        "borderRadius": "8px",
        "padding": "10px"
      },
      "dragColor": "#00c851"
    },
    {
      "id": "sqs",
      "name": "SQS Queue",
      "displayName": "📬 SQS Queue",
      "emoji": "📬",
      "description": "Message queue service",
      "category": "messaging",
      "style": {
        "backgroundColor": "#fff0e6",
        "color": "#2d3748",
        "border": "2px solid #ffb347",
        "borderRadius": "8px",
        "padding": "10px",
        "fontSize": "14px",
        "fontWeight": "bold",
        "textAlign": "center",
        "cursor": "grab"
      },
      "nodeStyle": {
        "backgroundColor": "#fff",
        "color": "#2d3748",
        "fontSize": "14px",
        "fontWeight": "bold",
        "border": "2px solid #ffb347",
        "borderRadius": "8px",
        "padding": "10px"
      },
      "dragColor": "#ffb347"
    }
  ]
}
```

## Lợi ích của approach này

1. **Dễ bảo trì**: Không cần phải sửa code để thêm/bớt components
2. **Tách biệt concerns**: Logic ứng dụng tách biệt khỏi data configuration
3. **Linh hoạt**: Dễ dàng thay đổi giao diện, màu sắc, icon
4. **Scalable**: Có thể dễ dàng thêm nhiều components mà không lo conflict code
5. **Reusable**: Config có thể được sử dụng cho nhiều mục đích khác nhau

## Cấu trúc file config

- `awsComponents[]`: Danh sách tất cả AWS components
- `defaultNodeStyle`: Style mặc định cho các nodes
- `workspace`: Style cho workspace (drag over/normal state)
- `ui.colors`: Bảng màu của ứng dụng
- `ui.buttons`: Style cho các loại buttons khác nhau