import {createStore} from 'redux'
import CountReducer from '../reducers/CountReducer'


const store = createStore(CountReducer)

console.log(store);
console.log(store.getState());

export default store;

