# Image Guide for ShopGro

## Current Setup: Using Unsplash Images

I've updated your project to use **Unsplash** - a free stock photo service. The images are now real grocery product photos instead of placeholders.

### Current Image URLs:
- **Apple**: https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=300&h=300&fit=crop
- **Banana**: https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=300&fit=crop
- **Carrot**: https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&h=300&fit=crop
- **Milk**: https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&h=300&fit=crop
- **Bread**: https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop

---

## Option 1: Using Unsplash (Current Method)

### How to Find Images:
1. Go to https://unsplash.com
2. Search for your product (e.g., "tomato", "cheese", "eggs")
3. Click on an image you like
4. Right-click the image and select "Copy Image Address"
5. Add query parameters for sizing: `?w=300&h=300&fit=crop`

### Example:
```
https://images.unsplash.com/photo-XXXXXXXXX?w=300&h=300&fit=crop
```

---

## Option 2: Using Local Images (Recommended for Production)

### Step 1: Create Images Folder
Create a folder: `public/images/products/`

### Step 2: Add Your Images
Place your product images in this folder:
```
public/
  └── images/
      └── products/
          ├── apple.jpg
          ├── banana.jpg
          ├── carrot.jpg
          └── milk.jpg
```

### Step 3: Update Image URLs
In `grocery.service.ts`, change the imageUrl to:
```typescript
imageUrl: '/images/products/apple.jpg'
```

### Example:
```typescript
private products: Product[] = [
  { 
    id: 1, 
    name: 'Apple', 
    description: 'Red Delicious Apple', 
    price: 1.5, 
    categoryId: 1, 
    imageUrl: '/images/products/apple.jpg',  // Local image
    stock: 50 
  },
  // ... more products
];
```

---

## Option 3: Using Other Free Image Services

### Picsum Photos (Random Images)
```
https://picsum.photos/300/300?random=1
```

### Lorem Picsum with Specific ID
```
https://picsum.photos/id/237/300/300
```

---

## When Adding Products in Admin Dashboard

### Using Unsplash:
1. Go to https://unsplash.com
2. Search for your product
3. Copy the image URL
4. Add `?w=300&h=300&fit=crop` at the end
5. Paste in the "Image URL" field

### Using Local Images:
1. Upload your image to `public/images/products/`
2. In the "Image URL" field, enter: `/images/products/your-image.jpg`

---

## Image Size Recommendations

- **Width**: 300-500px
- **Height**: 300-500px
- **Format**: JPG or PNG
- **File Size**: Keep under 200KB for fast loading

---

## Tips

1. **Consistent Sizing**: Use the same dimensions for all product images
2. **Square Images**: Use square images (300x300) for best results
3. **Quality**: Use high-quality images but optimize file size
4. **Naming**: Use descriptive names like `organic-apple.jpg` instead of `img1.jpg`

---

## Need Help?

If you want to switch to local images or need help finding specific product images, just let me know!
