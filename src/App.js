import {useState} from 'react';
import {Container} from 'react-bootstrap';
import './App.css';
function useInputWithValidate(initialValue) {
    const [value, setValue] = useState(initialValue);
    
    const onChange = (value) => {
        setValue(value);
    }
    
    const validator = () => {
        return value.search(/\d/) >= 0
    }

    return {value, onChange, validator}
}
const Form = () => {
    const input = useInputWithValidate('');
    const textArea = useInputWithValidate(''); 

    const color = input.validator() ? 'text-danger' : null;

    return (
        <Container>
            <form className="w-50 border mt-5 p-3 m-auto">
                <div className="mb-3">
                    <input value={`${input.value} / ${textArea.value}`} type="text" className='form-control' readOnly/>
                    <label htmlFor="exampleFormControlInput1" className="form-label">Email address</label>
                    <input 
                    onChange={(e)=>{input.onChange(e.target.value)}} 
                    value={input.value}
                    className = {`form-control ${color}`}
                    type="email" id="exampleFormControlInput1" placeholder="name@example.com"/>
                    </div>
                    <div className="mb-3">
                    <label htmlFor="exampleFormControlTextarea1" className="form-label">Example textarea</label>
                    <textarea 
                    onChange={(e)=>{textArea.onChange(e.target.value)}}
                    value={textArea.value}
                    className="form-control" id="exampleFormControlTextarea1" rows="3"></textarea>
                </div>
            </form>
        </Container>
    )
}

function App() {
    return (
        <Form/>
    );
}

export default App;
