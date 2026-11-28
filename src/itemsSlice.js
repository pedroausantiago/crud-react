import { createSlice } from '@reduxjs/toolkit';

const itemsSlice = createSlice({
    name: 'items',

    initialState: [],

    reducers: {
        adicionarItem: (state, action) => {
            state.push(action.payload);
        },

        atualizarItem: (state, action) => {
            const { indice, valor } = action.payload;
            state[indice] = valor;
        },

        removerItem: (state, action) => {
            state.splice(action.payload, 1);
        }
    }
});

export const {
    adicionarItem,
    atualizarItem,
    removerItem
} = itemsSlice.actions;

export default itemsSlice.reducer;