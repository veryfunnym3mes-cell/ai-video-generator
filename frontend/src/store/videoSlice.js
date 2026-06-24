import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { videoAPI } from '../services/api';

const initialState = {
  videos: [],
  currentVideo: null,
  loading: false,
  error: null,
  totalVideos: 0,
  currentPage: 1,
  perPage: 10,
};

export const fetchVideos = createAsyncThunk(
  'videos/fetchVideos',
  async ({ page, perPage }, { rejectWithValue }) => {
    try {
      const response = await videoAPI.listVideos(page, perPage);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch videos');
    }
  }
);

export const generateVideo = createAsyncThunk(
  'videos/generateVideo',
  async (videoData, { rejectWithValue }) => {
    try {
      const response = await videoAPI.generateVideo(videoData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to generate video');
    }
  }
);

export const getVideoStatus = createAsyncThunk(
  'videos/getStatus',
  async (videoId, { rejectWithValue }) => {
    try {
      const response = await videoAPI.getVideoStatus(videoId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch status');
    }
  }
);

export const deleteVideo = createAsyncThunk(
  'videos/deleteVideo',
  async (videoId, { rejectWithValue }) => {
    try {
      await videoAPI.deleteVideo(videoId);
      return videoId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to delete video');
    }
  }
);

const videoSlice = createSlice({
  name: 'videos',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentVideo: (state) => {
      state.currentVideo = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch Videos
    builder
      .addCase(fetchVideos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVideos.fulfilled, (state, action) => {
        state.loading = false;
        state.videos = action.payload.videos;
        state.totalVideos = action.payload.total;
        state.currentPage = action.payload.current_page;
      })
      .addCase(fetchVideos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Generate Video
    builder
      .addCase(generateVideo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(generateVideo.fulfilled, (state, action) => {
        state.loading = false;
        state.currentVideo = action.payload;
      })
      .addCase(generateVideo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Get Status
    builder
      .addCase(getVideoStatus.fulfilled, (state, action) => {
        if (state.currentVideo && state.currentVideo.id === action.payload.id) {
          state.currentVideo.status = action.payload.status;
          state.currentVideo.progress = action.payload.progress;
        }
      });

    // Delete Video
    builder
      .addCase(deleteVideo.fulfilled, (state, action) => {
        state.videos = state.videos.filter(v => v.id !== action.payload);
      });
  },
});

export const { clearError, clearCurrentVideo } = videoSlice.actions;
export default videoSlice.reducer;
