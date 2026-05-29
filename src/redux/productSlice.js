import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const localProducts = [
  {
    id: 1,
    title: "New Rules Graphic Tee",
    price: 29.99,
    category: "men's clothing",
    description: "Black graphic t-shirt with New Rules print on chest and sleeve bands.",
    image: "/images/Frame_32.png",
    rating: { rate: 4.5, count: 120 }
  },
  {
    id: 2,
    title: "Slim Fit Blue Jeans",
    price: 59.99,
    category: "men's clothing",
    description: "Classic slim fit blue denim jeans with subtle distressing.",
    image: "/images/Frame_33.png",
    rating: { rate: 4.3, count: 98 }
  },
  {
    id: 3,
    title: "Flannel Check Shirt",
    price: 44.99,
    category: "men's clothing",
    description: "Red and navy plaid flannel shirt, perfect for casual layering.",
    image: "/images/Frame_34.png",
    rating: { rate: 4.6, count: 75 }
  },
  {
    id: 4,
    title: "Raglan Stripe Tee",
    price: 27.99,
    category: "men's clothing",
    description: "Orange and black raglan t-shirt with vertical pinstripe detail.",
    image: "/images/Frame_38.png",
    rating: { rate: 4.2, count: 60 }
  },
  {
    id: 5,
    title: "Mandarin Collar Linen Shirt",
    price: 49.99,
    category: "men's clothing",
    description: "Green striped linen shirt with mandarin collar for a relaxed look.",
    image: "/images/frame32.png",
    rating: { rate: 4.7, count: 88 }
  },
  {
    id: 6,
    title: "Courage Graphic Tee",
    price: 32.99,
    category: "men's clothing",
    description: "Burnt orange t-shirt with bold Courage graphic print.",
    image: "/images/Frame33.png",
    rating: { rate: 4.4, count: 102 }
  },
  {
    id: 7,
    title: "Distressed Denim Shorts",
    price: 39.99,
    category: "men's clothing",
    description: "Light wash denim shorts with relaxed fit and distressed details.",
    image: "/images/Frame34.png",
    rating: { rate: 4.1, count: 55 }
  },
  {
    id: 8,
    title: "Slim Black Jeans",
    price: 54.99,
    category: "men's clothing",
    description: "Washed black slim fit jeans for a sharp everyday look.",
    image: "/images/Frame38.png",
    rating: { rate: 4.5, count: 130 }
  }
];

const initialState = {
  products: [],
  product: {},
  loading: false
}

export const getProducts = createAsyncThunk(
  'products/getProducts',
  async () => {
    return localProducts;
  }
);

export const getProductDetail = createAsyncThunk(
  'product',
  async (id) => {
    const product = localProducts.find(p => p.id === parseInt(id));
    return product;
  }
)

export const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getProducts.pending, (state) => {
      state.loading = true;
    })
    builder.addCase(getProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.products = action.payload;
    })
    builder.addCase(getProductDetail.pending, (state) => {
      state.loading = true;
    })
    builder.addCase(getProductDetail.fulfilled, (state, action) => {
      state.loading = false;
      state.product = action.payload;
    })
  }
})

export default productSlice.reducer;
