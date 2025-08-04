export interface HomeItem {
  id: string;
  title: string;
  description: string;
  image?: string;
  createdAt: string;
}

export interface HomeState {
  items: HomeItem[];
  selectedItem: HomeItem | null;
  searchQuery: string;
  filters: {
    category?: string;
    sortBy?: 'date' | 'title' | 'popularity';
  };
  loading: boolean;
  error: string | null;
}

export interface DetailItem {
  id: string;
  title: string;
  description: string;
  content: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
}

export interface DetailState {
  item: DetailItem | null;
  relatedItems: DetailItem[];
  isBookmarked: boolean;
  isLiked: boolean;
  likeCount: number;
  loading: boolean;
  error: string | null;
} 