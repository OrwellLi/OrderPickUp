# Coffee Pre-Order & Pickup App - Design Guidelines

## Design Approach
**Reference-Based Design**: Exact replication of the provided rental app UI/UX, adapted for coffee ordering context.

## Core Visual Identity

### Color Palette
- **Background**: Pure white (#FFFFFF)
- **Primary Accents**: Blue for prices, verification badges, selected states
- **Text**: Dark gray (#1F2937) for primary text
- **Secondary**: Light gray (#F3F4F6) for input backgrounds and filters
- **Success/Active**: Green for time slots and status indicators

### Typography
- **Font Family**: Inter or Roboto
- **Headings**: 600-700 weight, 18-24px
- **Body**: 400-500 weight, 14-16px
- **Small Text**: 400 weight, 12-14px
- **Price Display**: 600 weight, medium-large sizing

### Spacing System
- Use Tailwind units: 2, 3, 4, 5, 8, 12, 16, 20
- Card padding: p-4 to p-5
- Section spacing: py-8 to py-12
- Component gaps: gap-3 to gap-4

### Visual Elements
- **Border Radius**: 16-20px for all cards and containers, 12px for buttons, 8px for inputs
- **Shadows**: Soft, elevated shadows for cards (shadow-lg, shadow-2xl)
- **Icons**: Material Design icon set throughout

## Screen-by-Screen Specifications

### 1. Map Screen (Main)
**Layout**:
- Full-screen Google Maps as base layer
- Fixed top bar with close (X) button left, menu (⋮) and location dropdown right
- Fixed bottom panel with rounded-t-3xl, white background, shadow-2xl

**Map Markers**:
- Circular SVG markers with price inside
- Display cheapest coffee price at each location
- Size: 80x80px, centered on coordinates
- Selected marker: Blue (#1E40AF), Unselected: Dark gray (#1F2937)
- White text, 600 weight, centered

**Bottom Panel Structure**:
1. Filters bar with icons for: filter, sort, coffee category dropdown, cafe brand dropdown
2. Row with heart icon (favorites) + "Найдено: X кофеен" text
3. Horizontal scrollable carousel of coffee shop cards

### 2. Coffee Shop Card (Carousel)
**Card Dimensions**: ~280px width, auto height, rounded-2xl, shadow-md

**Content Structure** (top to bottom):
- Photo (16:9 ratio, rounded-t-2xl, object-cover)
- Padding container (p-4):
  - Shop name (font-semibold, text-lg) + verified badge if applicable
  - Price: "от X сум / от $X" (blue text, font-medium)
  - Rating: ★ 4.8 (128) - star icon + number
  - Hours: "08:00 – 23:00 • открыто" (green "открыто" or red "закрыто")
  - Distance: "1.2 км • 4 мин пешком"
  - Bottom row: Heart icon (right) + "Карта" button (dark, rounded-lg)

### 3. Full-Screen Coffee Shop Detail
**Layout**:
- Full-screen overlay with white background
- Photo gallery at top (swipeable, 1/3 indicator)
- Scroll container for content
- Fixed bottom button "Выбрать время и заказать"

**Content**:
- Large shop name + blue verification checkmark
- Address with location icon
- Small embedded Google Map (height: 200px) with pin + "Нажмите для взаимодействия" text
- Additional info sections as needed

**Bottom Navigation**:
- Back arrow (left), share icon, heart icon, large "Заказать" button (blue, full width)

### 4. Time Selection & Menu Screen
**Header**:
- Shop name + address (sticky)
- Time picker section with:
  - "Как можно скорее" option (default, shows 15-25 min estimate)
  - Grid of time slots (15-min intervals: 09:15, 09:30, etc.)
  - Selected slot: green background, rounded-lg

**Menu Section**:
- Horizontal category tabs: Кофе | Десерты | Чай | Холодные
- Product grid (2 columns on mobile, 3-4 on desktop):
  - Product photo (square, rounded-lg)
  - Name (font-medium)
  - Price (blue, font-semibold)
  - "+" button (bottom-right, blue circle)
  - Popular items marked with 🔥 or "Хит" badge

**Fixed Bottom Cart**:
- Shows item count + total
- Blue "Перейти к оплате" button

### 5. Cart & Checkout
**Cart Items**:
- List with product image (small), name, quantity controls (- and +), price, delete icon
- Light gray background for each item card, rounded-lg, p-3, gap-3 between items

**Order Details**:
- Time slot display (editable)
- Input fields: Name, Phone (required), Comment (optional)
- All inputs: light gray background, rounded-lg, p-3

**Payment Options**:
- Radio buttons for: СБП (primary), Click, Payme, Наличными при получении
- СБП option shows QR code generation capability

**Summary**:
- Total with large text
- Large blue "Оформить заказ" button

### 6. Order Confirmation & Tracking
**Header**:
- Order number display: "#2847" (large, centered)
- Selected time: "11:45" (prominent)

**Status Tracking**:
- Horizontal progress bar or vertical timeline
- States: Принят → Готовится → Готов к выдаче
- Active state highlighted in blue/green

**Location Info**:
- Shop address
- Small embedded map (150-200px height)

**Action Button**:
- "Я уже здесь" button (blue, rounded-lg, full width)

## Interactive Elements

### Buttons
- **Primary**: Blue background, white text, rounded-lg, shadow-sm, px-6 py-3
- **Secondary**: Light gray background, dark text, rounded-lg, px-4 py-2
- **Icon Buttons**: Circular or square, p-2, subtle hover effect
- **On Images**: Blurred background (backdrop-blur-sm), semi-transparent

### Inputs
- Light gray background (#F3F4F6)
- Rounded-lg borders
- Focus state: blue border
- Placeholder text in gray-400

### Cards
- White background
- Rounded-2xl edges
- Shadow-md to shadow-lg
- p-4 to p-5 internal padding

## Responsive Behavior
- Mobile-first design
- Carousel cards: single column scroll on mobile
- Menu grid: 2 columns mobile, 3-4 desktop
- Map: full screen on all devices
- Bottom panels: always fixed, slide up on mobile

## Accessibility
- Material Design icons throughout
- Clear contrast ratios
- Touch targets minimum 44x44px
- Readable font sizes (minimum 14px)

## Multi-Language Support
- Russian and Uzbek (Cyrillic and Latin)
- Language toggle in menu
- All text strings localized

## Images
Use high-quality coffee shop and product photography:
- **Shop Photos**: Professional cafe interiors/exteriors, warm lighting
- **Product Photos**: Clean, well-lit coffee beverages on white/neutral backgrounds
- **Hero/Gallery**: 3-5 images per shop showing atmosphere and offerings
- All images: optimized WebP format, lazy loading enabled