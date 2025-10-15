import { applyMiddleware, combineReducers, legacy_createStore } from "redux";
import { thunk } from "redux-thunk";
import { authReducer } from "./Auth/auth.reducer";

const rootreducers = combineReducers({
    auth: authReducer
})

export const store = legacy_createStore(rootreducers, applyMiddleware(thunk));