import "./Statuses.css";
import "./Table.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrash, faPlus } from "@fortawesome/free-solid-svg-icons";
import { Modal } from "../components/Modal";
import { confirmAlert } from 'react-confirm-alert';
import 'react-confirm-alert/src/react-confirm-alert.css';
import { toast, ToastContainer, Flip } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './admin.css';
import { API_BASE_URL } from '../config/apiConfig';

interface BStatus {
    id: number,
    name: string
}
export default function BuildingStatuses() {
    const [statuses, setStatuses] = useState<BStatus[]>();
    const [showModal, setShowModal] = useState<boolean>();
    const [editStatuses, setEditStatuses] = useState<BStatus>();
    const navigate = useNavigate();

    useEffect(() => {
        if (new Date(localStorage.getItem('login-info-expires') || '2000-01-01T00:00:00Z') < new Date()) {
            navigate("/");
        }
        setShowModal(false);
        populateStatuses();
    }, []);

    const handleAddClick = () => {
        setEditStatuses({ id: 0, name: '' });
        setShowModal(true);
    }

    const handleEditClick = function (item: BStatus) {
        return () => {
            setEditStatuses(item);
            setShowModal(true);
        }
    }

    const updateStatus = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;

        if (!editStatuses)
            return;
        setEditStatuses({
            ...editStatuses,
            [name]: type === 'checkbox' ? checked : type === 'number' ? Number(value) : value
        });
    }

    const handleDeleteClick = function (item: BStatus) {
        return () => {
            confirmAlert({
                title: 'Confirm Delete',
                message: `Are you sure you want to delete "${item.name}"?`,
                buttons: [
                    {
                        label: 'Yes',
                        onClick: () => deleteStatus(item.id)
                    },
                    {
                        label: 'No',
                        onClick: () => { }
                    }
                ]
            });
        }
    }

    const deleteStatus = async (id: number) => {
        try {
            const response = await fetch(`${API_BASE_URL}/statuses/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem('login-info-token')
                }
            });
            if (response.ok) {
                populateStatuses(); // Refresh the list
                toast.success('Status deleted successfully!');
            } else {
                if (response.status === 401) {
                    navigate("/");
                }
                toast.error('Failed to delete status!');
            }
        } catch (error) {
            console.error('Error deleting status:', error);
            toast.error('Error deleting status!');
        }
    }

    const handleCloseModal = () => {
        setShowModal(false);
        setEditStatuses(undefined);
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE_URL}/statuses/save`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem('login-info-token')
                },
                body: JSON.stringify(editStatuses)
            });
            if (response.ok) {
                const status = await response.json();
                if (status.success) {
                    populateStatuses();
                    handleCloseModal();
                    toast.success(status.message);
                    return;
                }
                toast.error(status.message);


            } else {
                if (response.status === 401) {
                    navigate("/");
                }
                toast.error('Failed to save the status!');
            }
        } catch (error) {
            console.error('Error saving status:', error);
            toast.error('Error saving status!');
        }
    }

    const preventDefaultOnEnter = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
        }
    }

    return <div className="centered-limited-div">
        <div><h2>STATUSES</h2></div>
        <hr></hr>
        <div>
            <table className="admin-table">
                <thead>
                    <tr><th colSpan={3} className="txt-right"><button className="p-1 mx-3 btn-success" onClick={handleAddClick}><FontAwesomeIcon icon={faPlus} /></button></th></tr>
                    <tr className="admin-table-header">
                        <th className="txt-left">Status Name</th>
                        <th className="admin-column-action" style={{ width: "100px" }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {statuses == undefined || statuses?.length == 0 ? <tr><td className="txt-center" colSpan={3}>No Data</td></tr> :
                        statuses.map(x =>
                            <tr key={x.id.toString()}>
                                <td className="txt-left">{x.name}</td>
                                <td style={{textAlign:"center"}}><button className="p-1 btn-success" onClick={handleEditClick(x)}><FontAwesomeIcon icon={faEdit} /></button>
                                    <button className="p-1 btn-danger" onClick={handleDeleteClick(x)}><FontAwesomeIcon icon={faTrash} /></button></td>
                            </tr>
                        )}
                </tbody>
            </table>
        </div>
        <Modal
            isOpen={showModal || false}
            onClose={handleCloseModal}
            title={editStatuses ? "Edit Status" : "Add Status"}
        >
            <form onSubmit={handleSubmit} onKeyDown={preventDefaultOnEnter}>
                <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="name">Status Name:</label>
                    <input
                        type="text"
                        name="name"
                        defaultValue={editStatuses?.name || ''}
                        onChange={updateStatus}
                        style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
                    />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                    <button type="button" className="btn-cancel" onClick={handleCloseModal}>Cancel</button>
                    <button type="submit" className="btn-save">Save</button>
                </div>
            </form>
        </Modal>

        <ToastContainer
            aria-label=""
            position="bottom-center"
            autoClose={2000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
            transition={Flip}
        />

    </div>

    async function populateStatuses() {
        const response = await fetch(`${API_BASE_URL}/statuses/list`);
        if (response.ok) {

            const data = await response.json();
            setStatuses(data);
        }
    }
}

