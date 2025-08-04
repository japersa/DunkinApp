import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { DetailItem, DetailState } from '../../types';

const initialState: DetailState = {
  item: null,
  relatedItems: [],
  isBookmarked: false,
  isLiked: false,
  likeCount: 0,
  loading: false,
  error: null,
};

export const fetchDetailItem = createAsyncThunk(
  'detail/fetchItem',
  async (id: string, { rejectWithValue }) => {
    try {
      await new Promise<void>(resolve => setTimeout(resolve, 800));
      
      const mockItem: DetailItem = {
        id,
        title: `Detailed View for Item ${id}`,
        description: `This is a comprehensive view of item ${id} with all its details.`,
        content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        tags: ['sample', 'detail', 'view'],
        author: {
          id: '1',
          name: 'John Doe',
          avatar: 'https://via.placeholder.com/40',
        },
      };
      
      return mockItem;
    } catch (error) {
      return rejectWithValue('Failed to fetch detail item');
    }
  }
);

export const fetchRelatedItems = createAsyncThunk(
  'detail/fetchRelatedItems',
  async (id: string, { rejectWithValue }) => {
    try {
      await new Promise<void>(resolve => setTimeout(resolve, 600));
      
      const mockRelatedItems: DetailItem[] = [
        {
          id: 'related-1',
          title: 'Related Item 1',
          description: 'This is a related item.',
          content: 'Content for related item 1.',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          tags: ['related'],
          author: {
            id: '2',
            name: 'Jane Smith',
          },
        },
        {
          id: 'related-2',
          title: 'Related Item 2',
          description: 'Another related item.',
          content: 'Content for related item 2.',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          tags: ['related'],
          author: {
            id: '3',
            name: 'Bob Johnson',
          },
        },
      ];
      
      return mockRelatedItems;
    } catch (error) {
      return rejectWithValue('Failed to fetch related items');
    }
  }
);

const detailSlice = createSlice({
  name: 'detail',
  initialState,
  reducers: {
    setItem: (state, action: PayloadAction<DetailItem | null>) => {
      state.item = action.payload;
    },
    toggleBookmark: (state) => {
      state.isBookmarked = !state.isBookmarked;
    },
    toggleLike: (state) => {
      state.isLiked = !state.isLiked;
      state.likeCount += state.isLiked ? 1 : -1;
    },
    setLikeCount: (state, action: PayloadAction<number>) => {
      state.likeCount = action.payload;
    },
    clearDetail: (state) => {
      state.item = null;
      state.relatedItems = [];
      state.isBookmarked = false;
      state.isLiked = false;
      state.likeCount = 0;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDetailItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDetailItem.fulfilled, (state, action) => {
        state.loading = false;
        state.item = action.payload;
      })
      .addCase(fetchDetailItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchRelatedItems.pending, (_state) => {
      })
      .addCase(fetchRelatedItems.fulfilled, (state, action) => {
        state.relatedItems = action.payload;
      })
      .addCase(fetchRelatedItems.rejected, (state, action) => {
        console.warn('Failed to fetch related items:', action.payload);
      });
  },
});

export const {
  setItem,
  toggleBookmark,
  toggleLike,
  setLikeCount,
  clearDetail,
} = detailSlice.actions;

export default detailSlice.reducer; 