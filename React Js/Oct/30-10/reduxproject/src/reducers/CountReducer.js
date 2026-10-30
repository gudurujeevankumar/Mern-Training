
let initialState = {count:0 , likes:10}

function CountReducer( state = initialState, action){

  switch (action.type) {
    case 'INC':
      return {...state,count:state.count + 1};
    case 'DEC':
      return { ...state, count: state.count - 1 };
    case 'INCBY':
      return { ...state, count: state.count + action.payload };
    case 'RESET':
      return { ...state, count: 0}
    default:
      return state
  }

}
export default CountReducer;
