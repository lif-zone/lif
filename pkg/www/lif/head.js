import ReactDOM from 'react-dom';

export default function Head({children}){
    return ReactDOM.createPortal(children, document.head);
}
