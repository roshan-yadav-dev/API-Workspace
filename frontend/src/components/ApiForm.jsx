import { useApiWorkspace } from '../hooks/useApiWorkspace';
import ApiFormView from './ApiFormView';
import './ApiForm.css';

function ApiForm() {
    const workspace = useApiWorkspace();

    return <ApiFormView ws={workspace} />;
}

export default ApiForm;
