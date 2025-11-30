import { useEffect, useMemo, useState } from "react";
import "./App.css";
import MobileApp from "./mobile-app";
import axios from "axios";

function App() {
    const [id, setId] = useState(0);
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("");
    const [date, setDate] = useState("");
    const [description, setDescription] = useState("");
    const [transaction, setTransaction] = useState([]);

    useEffect(() => {
        const getData = async () => {
            try {
                const res = await axios.get(
                    "http://localhost:5000/api/transactions",
                );
                setTransaction(res.data);
            } catch (error) {
                console.error("Error fetching transactions:", error);
            }
        };
        getData();
    }, []);

    const handleTypeChange = (newType) => {
        setType(newType);
    };

    const handleAddTransaction = async () => {
        const newExpenseTracker = {
            name,
            amount: amount,
            type,
            date,
            description,
        };

        if (!type) {
            alert("Vui lòng chọn loại giao dịch");
            return;
        }

        try {
            const res = await axios.post(
                "http://localhost:5000/api/transactions",
                newExpenseTracker,
            );
            const addedTransaction = res.data;
            setTransaction([...transaction, addedTransaction]);
            setName("");
            setAmount("");
            setType("");
            setDate("");
            setDescription("");
        } catch (error) {
            console.error("Error adding transaction:", error);
        }
    };

    const totalIncome = useMemo(() => {
        return transaction
            .filter((t) => t.type === "Thu Nhập")
            .reduce((sum, item) => sum + item.amount, 0);
    }, [transaction]);

    const totalExpense = useMemo(() => {
        return transaction
            .filter((item) => item.type === "Chi Tiêu")
            .reduce((sum, item) => sum + item.amount, 0);
    }, [transaction]);

    const balance = useMemo(() => {
        return totalIncome - totalExpense;
    }, [totalIncome, totalExpense]);

    const handleDeleteTransaction = async (transactionId) => {
        try {
            await axios.delete(
                `http://localhost:5000/api/transactions/${transactionId}`,
            );
            setTransaction(
                transaction.filter((item) => item.id !== transactionId),
            );
        } catch (error) {
            console.error("Error deleting transaction:", error);
        }
    };

    const formatCurrency = (value) => {
        return new Intl.NumberFormat("vi-VN").format(value);
    };

    return (
        <div className='container'>
            <div>
                <h1>Trình Quản Lý Chi Tiêu</h1>
                <p className='subtitle'>
                    Quản lý thu chi cá nhân một cách hiệu quả
                </p>
            </div>

            <div className='main-content'>
                <MobileApp
                    name={name}
                    setName={setName}
                    amount={amount}
                    setAmount={setAmount}
                    type={type}
                    setType={setType}
                    date={date}
                    setDate={setDate}
                    description={description}
                    setDescription={setDescription}
                    handleTypeChange={handleTypeChange}
                    handleAddTransaction={handleAddTransaction}
                />

                <div className='result'>
                    <div className='stats-grid'>
                        <div className='stat-card green'>
                            <div className='stat-label'>Tổng Thu Nhập</div>
                            <div className='stat-value'>
                                + {formatCurrency(totalIncome)}
                                <span className='stat-unit'>₫</span>
                            </div>
                        </div>
                        <div className='stat-card red'>
                            <div className='stat-label'>Tổng Chi Tiêu</div>
                            <div className='stat-value'>
                                - {formatCurrency(totalExpense)}
                                <span className='stat-unit'>₫</span>
                            </div>
                        </div>
                        <div className='stat-card blue'>
                            <div className='stat-label'>Số Dư</div>
                            <div className='stat-value'>
                                {formatCurrency(balance)}
                                <span className='stat-unit'>₫</span>
                            </div>
                        </div>
                    </div>

                    <div className='transactions-card'>
                        {!transaction.length ? (
                            <div>
                                <div className='empty-state' id='emptyState'>
                                    <p>Chưa có giao dịch nào</p>
                                    <p>Hãy thêm giao dịch đầu tiên</p>
                                </div>
                                <div
                                    className='transaction-list'
                                    id='transactionList'></div>
                            </div>
                        ) : (
                            <div className='table-container'>
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Tên</th>
                                            <th>Số Tiền</th>
                                            <th>Loại</th>
                                            <th>Ngày</th>
                                            <th>Mô Tả</th>
                                            <th>Hành động</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {transaction.map((item, index) => {
                                            return (
                                                <tr key={index}>
                                                    <td>{item.name}</td>
                                                    <td>
                                                        {item.amount &&
                                                            formatCurrency(
                                                                item.amount,
                                                            )}
                                                        đ
                                                    </td>
                                                    <td>{item.type}</td>
                                                    <td>{item.date}</td>
                                                    <td>{item.description}</td>
                                                    <td>
                                                        <button
                                                            className='btn-delete'
                                                            onClick={() =>
                                                                handleDeleteTransaction(
                                                                    item.id,
                                                                )
                                                            }>
                                                            Xóa
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
