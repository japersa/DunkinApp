import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { HomeItem, HomeState } from '../../types';

const initialState: HomeState = {
  items: [],
  selectedItem: null,
  searchQuery: '',
  filters: {},
  loading: false,
  error: null,
};

export const fetchHomeItems = createAsyncThunk(
  'home/fetchItems',
  async (_, { rejectWithValue }) => {
    try {
      await new Promise<void>(resolve => setTimeout(resolve, 1000));
      
      const mockItems: HomeItem[] = [
        {
          id: '1',
          title: 'Welcome to MyApp',
          description: 'This is a sample item for the home screen.',
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          title: 'Getting Started',
          description: 'Learn how to use the app effectively.',
          createdAt: new Date().toISOString(),
        },
        {
          id: '3',
          title: 'Features Overview',
          description: 'Discover all the amazing features available.',
          createdAt: new Date().toISOString(),
        },
      ];
      
      return mockItems;
    } catch (error) {
      return rejectWithValue('Failed to fetch items');
    }
  }
);

export const fetchItemById = createAsyncThunk(
  'home/fetchItemById',
  async (id: string, { rejectWithValue }) => {
    try {
      await new Promise<void>(resolve => setTimeout(resolve, 500));
      
      const mockItem: HomeItem = {
        id,
        title: `Item ${id}`,
        description: `This is the detail view for item ${id}.`,
        createdAt: new Date().toISOString(),
      };
      
      return mockItem;
    } catch (error) {
      return rejectWithValue('Failed to fetch item');
    }
  }
);

const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setSelectedItem: (state, action: PayloadAction<HomeItem | null>) => {
      state.selectedItem = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<HomeState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {};
    },
    addItem: (state, action: PayloadAction<HomeItem>) => {
      state.items.unshift(action.payload);
    },
    updateItem: (state, action: PayloadAction<HomeItem>) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHomeItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHomeItems.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchHomeItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchItemById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchItemById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedItem = action.payload;
      })
      .addCase(fetchItemById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setSearchQuery,
  setSelectedItem,
  setFilters,
  clearFilters,
  addItem,
  updateItem,
  removeItem,
} = homeSlice.actions;

export default homeSlice.reducer; 