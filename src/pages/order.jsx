import style from '../css/order.module.css';

const Order = () => {

    const tables = [
        { id: 1, name: "ໂຕະເບີ 1", status: "Empty" },
        { id: 2, name: "ໂຕະເບີ 2", status: "Empty" },
        { id: 3, name: "ໂຕະເບີ 3", status: "Ordered" },
        { id: 4, name: "ໂຕະເບີ 4", status: "Ordered" },
         { id: 5, name: "ໂຕະເບີ 5", status: "Empty" },
        { id: 6, name: "ໂຕະເບີ 6", status: "Empty" },
        { id: 7, name: "ໂຕະເບີ 7", status: "Ordered" },
        { id: 8, name: "ໂຕະເບີ 8", status: "Ordered" },
         { id: 9, name: "ໂຕະເບີ 9", status: "Empty" },
        { id: 10, name: "ໂຕະເບີ 10", status: "Ordered" },
        { id: 11, name: "ໂຕະເບີ 11", status: "Ordered" },
        { id: 12, name: "ໂຕະເບີ 12", status: "Ordered" },
         { id: 13, name: "ໂຕະເບີ 13", status: "Empty" },
        { id: 14, name: "ໂຕະເບີ 14", status: "Ordered" },
        { id: 15, name: "ໂຕະເບີ 15", status: "Ordered" },
        { id: 16, name: "ໂຕະເບີ 16", status: "Ordered" },
        { id: 17, name: "ໂຕະເບີ 17", status: "Empty" },
        { id: 18, name: "ໂຕະເບີ 18", status: "Empty" },
        { id: 19, name: "ໂຕະເບີ 19", status: "Ordered" },
        { id: 20, name: "ໂຕະເບີ 20", status: "Ordered" },
        { id: 21, name: "ໂຕະເບີ 21", status: "Empty" },
        { id: 22, name: "ໂຕະເບີ 22", status: "Empty" },
        { id: 23, name: "ໂຕະເບີ 23", status: "Ordered" },
        { id: 24, name: "ໂຕະເບີ 24", status: "Ordered" },
        { id: 25, name: "ໂຕະເບີ 25", status: "Empty" },
        { id: 26, name: "ໂຕະເບີ 26", status: "Ordered" },
        { id: 27, name: "ໂຕະເບີ 27", status: "Ordered" },
        { id: 28, name: "ໂຕະເບີ 28", status: "Ordered" },
        { id: 29, name: "ໂຕະເບີ 29", status: "Empty" },
        { id: 30, name: "ໂຕະເບີ 30", status: "Ordered" },
         { id: 1, name: "ໂຕະເບີ 1", status: "Empty" },
        { id: 2, name: "ໂຕະເບີ 2", status: "Empty" },
        { id: 3, name: "ໂຕະເບີ 3", status: "Ordered" },
        { id: 4, name: "ໂຕະເບີ 4", status: "Ordered" },
         { id: 5, name: "ໂຕະເບີ 5", status: "Empty" },
        { id: 6, name: "ໂຕະເບີ 6", status: "Empty" },
        { id: 7, name: "ໂຕະເບີ 7", status: "Ordered" },
        { id: 8, name: "ໂຕະເບີ 8", status: "Ordered" },
         { id: 9, name: "ໂຕະເບີ 9", status: "Empty" },
        { id: 10, name: "ໂຕະເບີ 10", status: "Ordered" },
        { id: 11, name: "ໂຕະເບີ 11", status: "Ordered" },
        { id: 12, name: "ໂຕະເບີ 12", status: "Ordered" },
         { id: 13, name: "ໂຕະເບີ 13", status: "Empty" },
        { id: 14, name: "ໂຕະເບີ 14", status: "Ordered" },
        { id: 15, name: "ໂຕະເບີ 15", status: "Ordered" },
        { id: 16, name: "ໂຕະເບີ 16", status: "Ordered" },
        { id: 17, name: "ໂຕະເບີ 17", status: "Empty" },
        { id: 18, name: "ໂຕະເບີ 18", status: "Empty" },
        { id: 19, name: "ໂຕະເບີ 19", status: "Ordered" },
        { id: 20, name: "ໂຕະເບີ 20", status: "Ordered" },
        { id: 21, name: "ໂຕະເບີ 21", status: "Empty" },
        { id: 22, name: "ໂຕະເບີ 22", status: "Empty" },
        { id: 23, name: "ໂຕະເບີ 23", status: "Ordered" },
        { id: 24, name: "ໂຕະເບີ 24", status: "Ordered" },
        { id: 25, name: "ໂຕະເບີ 25", status: "Empty" },
        { id: 26, name: "ໂຕະເບີ 26", status: "Ordered" },
        { id: 27, name: "ໂຕະເບີ 27", status: "Ordered" },
        { id: 28, name: "ໂຕະເບີ 28", status: "Ordered" },
        { id: 29, name: "ໂຕະເບີ 29", status: "Empty" },
        { id: 30, name: "ໂຕະເບີ 30", status: "Ordered" },
        
    ];

    const getStatusColor = (status) => {
        if (status === "Empty") return "#2ecc71";     // green
        if (status === "Ordered") return "#3498db";   // blue
        return "#bdc3c7"; // default gray
    }

    const getStatusText = (status) => {
        if(status === "Empty") return "ຍັງຫວ່າງ";
        if(status === "Ordered") return "ມີລາຍການເຂົ້າ";
    }

    return (
        <div className={style.content}>
            <h2>Your orders</h2>
           <div className={style.tableList}>
                {tables.map((tables, index) => (
                    <div className={style.tableCard}>
                        <div className={style.status} style={{backgroundColor: getStatusColor(tables.status)}}>
                            <p>{getStatusText(tables.status)}</p>
                        </div>
                        <p>{tables.name}</p>    
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Order;