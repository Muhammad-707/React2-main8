import { users } from "@/config/config";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
export const UserSlice = createSlice({
  name: "users",
  initialState: {
    users: users,
    openEdit: false,
    editUser: null as any,
  },
  reducers: {
    // Удаление
    deleteUser: (state, action: PayloadAction<number>) => {
      state.users = state.users.filter((el: any) => el.id !== action.payload);
    },
    // Добавление
    addUser: (state, action: PayloadAction<any>) => {
      state.users.push(action.payload);
    },
    // Открытие редактирования
    setOpenEdit: (state, action: PayloadAction<boolean>) => {
      state.openEdit = action.payload;
    },
    // Выбор юзера
    setSelectUser: (state, action: PayloadAction<number>) => {
      state.editUser = state.users.find((el: any) => el.id === action.payload);
    },
    // Обновление (EDIT)
    putUser: (state, action: PayloadAction<any>) => {
      state.users = state.users.map((el: any) => 
        el.id === action.payload.id ? { ...el, ...action.payload } : el
      );
    },
  },
});

export const { addUser, deleteUser, setOpenEdit, setSelectUser, putUser } = UserSlice.actions;
export default UserSlice.reducer;