import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { TProfileMessage } from '../../shared/lib/types';
import {
  clearMessagesApi,
  getMessagesByUserIdApi,
  markMessageAsReadApi,
  saveMessageApi
} from '../../shared/api/messagesApi';

type MessagesState = {
  messages: TProfileMessage[];
  isLoading: boolean;
  error: string | null;
};

export const messagesInitialState: MessagesState = {
  messages: [],
  isLoading: false,
  error: null
};

export const fetchMessages = createAsyncThunk(
  'message/fetchMessages',
  getMessagesByUserIdApi
);

export const saveMessage = createAsyncThunk(
  'message/saveMessage',
  saveMessageApi
);

export const markMessageAsRead = createAsyncThunk(
  'message/markMessageAsRead',
  markMessageAsReadApi
);

export const clearMessages = createAsyncThunk(
  'message/clearMessages',
  clearMessagesApi
);

export const messageSlice = createSlice({
  name: 'messages',
  initialState: messagesInitialState,
  reducers: {},
  selectors: {
    getMessages(state) {
      return state;
    },
    getMessageById(state, messageId) {
      return state.messages.find((message) => message.id === messageId);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.messages = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isLoading = false;
      })
      .addCase(saveMessage.pending, (state) => {
        state.error = null;
        state.isLoading = true;
      })
      .addCase(saveMessage.fulfilled, (state, action) => {
        state.messages = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(saveMessage.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isLoading = false;
      })
      .addCase(markMessageAsRead.pending, (state) => {
        state.error = null;
        state.isLoading = true;
      })
      .addCase(markMessageAsRead.fulfilled, (state, action) => {
        state.messages = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(markMessageAsRead.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isLoading = false;
      })
      .addCase(clearMessages.pending, (state) => {
        ((state.error = null), (state.isLoading = true));
      })
      .addCase(clearMessages.fulfilled, (state, action) => {
        ((state.messages = action.payload),
          (state.isLoading = false),
          (state.error = null));
      })
      .addCase(clearMessages.rejected, (state, action) => {
        ((state.error = action.error.message as string),
          (state.isLoading = false));
      });
  }
});

export default messageSlice;
export const { getMessages, getMessageById } = messageSlice.selectors;
