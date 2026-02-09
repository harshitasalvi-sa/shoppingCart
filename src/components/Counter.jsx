const Counter = () => {
    const count = useSelector((state)=>{state.counter.value});
    const dispatch = useDispatch();
    return (
    <div>
        <h1>Counter App</h1>
        
        <button onClick={()=> dispatch({type : "increment"})}>+</button>
        <p>Count : {count}</p>
        <button onClick={dispatch({type : "decrement"})}>-</button>
        {/* <br /> <br /> */}
        <button onClick={dispatch({type : "reset"})}>Reset</button>

    </div>
  )
}

export default Counter