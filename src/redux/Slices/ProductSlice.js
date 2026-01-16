import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { create } from "flowbite-react/cli/commands/create";
import { useDispatch } from "react-redux";

export const getAllProducts = createAsyncThunk(
  "ProductSlice/getAllProducts",
  async () => {
    const result = await axios.get("https://dummyjson.com/products");
    return result.data.products;
  }
);

export const getSingleproduct = createAsyncThunk(
  "productslice/getSingleproduct",
  async (id) => {
    const result = await axios.get(`https://dummyjson.com/products/${id}`);
    return result.data;
  }
);
const dispatch = useDispatch();

const { product } = useSelector((state) => state.productReducer);
const ProductSlice = createSlice({
  name: "products",
  initialState: {
    allProducts: [],
    dummyProducts:[],
    // initially oru value assign chyuvan vendi aan
    loading: false,
    error: "",
    product: {},
  },
  reducers: {
    searchProduct: (state, argFromComp) => {
      state.allProducts = state.dummyProducts.filter((eachproduct) =>
        eachproduct.title
          .Lowercase()
          .includes(argFromComp.payload.toLowerCase())
      );
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getAllProducts.pending, (state, apiResult) => {
      state.product = {};
      state.error = "";
      state.loading = true;
    }),
      builder.addCase(getAllProducts.fulfilled, (state, apiResult) => {
        (state.product = apiResult), payload, (state.loading = false);
        state.error = "";
        state.dummyProducts=apiResult.payload
      }),
      builder.addCase(getAllProducts.rejected, (state, apiResult) => {
        state.product = {};
        state.loading = true;
        state.error = "";
      });
  },
});
export const {searchProduct}=ProductSlice.actions
export default ProductSlice.reducer;
