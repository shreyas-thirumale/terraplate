# TerraPlate - Visual Guide

## Main Dashboard

### Header
```
🍽️ TerraPlate
Track your UMD dining hall macros with ease.
📊 View History
```

### Macro Dashboard
```
┌─────────────────────────────────────────────────────────┐
│              📊 Daily Macro Summary                      │
├──────────────┬──────────────┬──────────────┬────────────┤
│   Calories   │   Protein    │    Carbs     │    Fat     │
│     🔥       │     💪       │     🍞       │    🥑     │
│    1,234     │    45.5g     │    150.2g    │   42.1g    │
│     kcal     │    grams     │    grams     │   grams    │
└──────────────┴──────────────┴──────────────┴────────────┘
```

### Menu Display
```
┌─────────────────────────────────────────────────────────┐
│  📅 Today's Menu (2024-11-27)    🔍 Search items...     │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  🌅 Breakfast (15 items)                                 │
├─────────────────────────────────────────────────────────┤
│  ┌──────────────────┐  ┌──────────────────┐            │
│  │ Scrambled Eggs   │  │ Bacon            │            │
│  │ 📏 1 serving     │  │ 📏 2 slices      │            │
│  │ 🔥 180 cal       │  │ 🔥 90 cal        │            │
│  │ 💪 12.5g protein │  │ 💪 6.0g protein  │            │
│  │ 🍞 2.3g carbs    │  │ 🍞 0.5g carbs    │            │
│  │ 🥑 13.2g fat     │  │ 🥑 7.0g fat      │            │
│  │ [1.0] [➕ Add]   │  │ [1.0] [➕ Add]   │            │
│  └──────────────────┘  └──────────────────┘            │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  ☀️ Lunch (20 items)                                     │
├─────────────────────────────────────────────────────────┤
│  [Similar layout to Breakfast]                          │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  🌙 Dinner (18 items)                                    │
├─────────────────────────────────────────────────────────┤
│  [Similar layout to Breakfast]                          │
└─────────────────────────────────────────────────────────┘
```

### Selected Items Sidebar
```
┌─────────────────────────────────┐
│  🛒 Selected Items              │
├─────────────────────────────────┤
│  ┌───────────────────────────┐  │
│  │ Scrambled Eggs        ❌  │  │
│  │ 1.5x 1 serving            │  │
│  │ 270 cal | 18.8g | 3.5g   │  │
│  └───────────────────────────┘  │
│                                 │
│  ┌───────────────────────────┐  │
│  │ Bacon                 ❌  │  │
│  │ 2x 2 slices               │  │
│  │ 180 cal | 12.0g | 1.0g   │  │
│  └───────────────────────────┘  │
│                                 │
│  ┌───────────────────────────┐  │
│  │ 💾 Save Daily Log         │  │
│  └───────────────────────────┘  │
│                                 │
│  3 items selected               │
└─────────────────────────────────┘
```

## History Page

```
← Back to Menu

📊 Your History
View your saved daily logs

┌─────────────────────────────────────────────────────────┐
│  Log #3                          Nov 27, 2024 10:30 AM  │
├──────────────┬──────────────┬──────────────┬────────────┤
│   Calories   │   Protein    │    Carbs     │    Fat     │
│    1,234     │    45.5g     │    150.2g    │   42.1g    │
└──────────────┴──────────────┴──────────────┴────────────┘
│  ▼ View Items (5)                                       │
│    • 1.5x Scrambled Eggs                                │
│    • 2x Bacon                                           │
│    • 1x Oatmeal                                         │
│    • 1x Orange Juice                                    │
│    • 1x Toast                                           │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  Log #2                          Nov 26, 2024 6:45 PM   │
├──────────────┬──────────────┬──────────────┬────────────┤
│   Calories   │   Protein    │    Carbs     │    Fat     │
│    2,100     │    85.2g     │    220.5g    │   65.3g    │
└──────────────┴──────────────┴──────────────┴────────────┘
│  ▼ View Items (8)                                       │
└─────────────────────────────────────────────────────────┘
```

## Toast Notifications

### Success
```
┌─────────────────────────────────┐
│ ✅ Added 1.5x Scrambled Eggs  × │
└─────────────────────────────────┘
```

### Error
```
┌─────────────────────────────────┐
│ ❌ Failed to save selection   × │
└─────────────────────────────────┘
```

### Info
```
┌─────────────────────────────────┐
│ ℹ️ Removed Bacon              × │
└─────────────────────────────────┘
```

## Loading States

### Menu Loading
```
┌─────────────────────────────────┐
│         ⟳ (spinning)            │
│   Loading today's menu...       │
└─────────────────────────────────┘
```

### Empty State
```
┌─────────────────────────────────┐
│           🍽️                    │
│    No items selected yet        │
│  Add items from the menu to     │
│     track your macros           │
└─────────────────────────────────┘
```

## Mobile View

### Stacked Layout
```
┌─────────────────────┐
│  🍽️ TerraPlate      │
│  Track your macros  │
│  📊 View History    │
├─────────────────────┤
│  Macro Dashboard    │
│  (2x2 grid)         │
├─────────────────────┤
│  Menu Display       │
│  (Single column)    │
├─────────────────────┤
│  Selected Items     │
│  (Full width)       │
└─────────────────────┘
```

## Color Scheme

### Primary Colors
- **Indigo**: #4F46E5 (Primary actions, headers)
- **Purple**: #7C3AED (Gradients, accents)
- **Gray**: #1F2937 (Text, backgrounds)

### Macro Colors
- **Calories**: Yellow (#FBBF24)
- **Protein**: Green (#10B981)
- **Carbs**: Blue (#3B82F6)
- **Fat**: Red (#EF4444)

### Status Colors
- **Success**: Green (#10B981)
- **Error**: Red (#EF4444)
- **Info**: Blue (#3B82F6)
- **Warning**: Yellow (#FBBF24)

## Typography

### Headings
- **H1**: 4xl-6xl, Bold, Gradient
- **H2**: 2xl-3xl, Bold
- **H3**: xl-2xl, Semibold

### Body
- **Regular**: Base, Normal
- **Small**: sm, Normal
- **Tiny**: xs, Normal

## Spacing

### Padding
- **Small**: 2-3 (8-12px)
- **Medium**: 4-6 (16-24px)
- **Large**: 8-12 (32-48px)

### Gaps
- **Tight**: 2-3 (8-12px)
- **Normal**: 4-6 (16-24px)
- **Loose**: 8-12 (32-48px)

## Animations

### Transitions
- **Hover**: 0.2s ease
- **Transform**: 0.3s ease-out
- **Fade**: 0.3s ease-in-out

### Effects
- **Hover Scale**: 1.05
- **Hover Translate**: -2px
- **Shadow**: Elevation on hover

## Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## Accessibility

### Features
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus indicators
- Color contrast (WCAG AA)

### TODO
- Screen reader testing
- Keyboard shortcuts
- High contrast mode
- Reduced motion support

---

**Note**: These are ASCII representations. The actual app uses modern CSS with gradients, shadows, and smooth animations.
