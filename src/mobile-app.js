import React from "react";

const MobileApp = (props) => {
    return (
        <div>
            <div className='form-card'>
                <div className='form-header'>Thêm Giao Dịch</div>
                <div className='form-body'>
                    <form id='transactionForm'>
                        <div className='form-group'>
                            <label>Tên Giao Dịch</label>
                            <input
                                type='text'
                                id='name'
                                placeholder='Vd: Ăn trưa, Mua sách...'
                                value={props.name}
                                onChange={(event) =>
                                    props.setName(event.target.value)
                                }
                                required
                            />
                        </div>

                        <div className='form-group'>
                            <label>Loại</label>
                            <div className='button-group'>
                                <button
                                    type='button'
                                    className={`btn btn-gray ${
                                        props.type === "Thu Nhập" ? "active" : ""
                                    }`}
                                    id='incomeBtn'
                                    onClick={() =>
                                        props.handleTypeChange("Thu Nhập")
                                    }>
                                    Thu Nhập
                                </button>
                                <button
                                    type='button'
                                    className={`btn btn-red ${
                                        props.type === "Chi Tiêu" ? "active" : ""
                                    }`}
                                    id='expenseBtn'
                                    onClick={() =>
                                        props.handleTypeChange("Chi Tiêu")
                                    }>
                                    Chi Tiêu
                                </button>
                            </div>
                        </div>

                        <div className='form-group'>
                            <label>Số Tiền</label>
                            <input
                                type='number'
                                id='amount'
                                min='0'
                                value={props.amount}
                                onChange={(event) =>
                                    props.setAmount(event.target.value)
                                }
                                required
                            />
                        </div>

                        <div className='form-group'>
                            <label>Ngày</label>
                            <input
                                type='date'
                                id='date'
                                value={props.date}
                                onChange={(event) =>
                                    props.setDate(event.target.value)
                                }
                                required
                            />
                        </div>

                        <div className='form-group'>
                            <label>Mô Tả (Tùy Chọn)</label>
                            <textarea
                                id='description'
                                placeholder='Thêm ghi chú...'
                                value={props.description}
                                onChange={(event) =>
                                    props.setDescription(event.target.value)
                                }></textarea>
                        </div>

                        <button
                            type='button'
                            className='btn-submit'
                            onClick={props.handleAddTransaction}>
                            Thêm Giao Dịch
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default MobileApp;
