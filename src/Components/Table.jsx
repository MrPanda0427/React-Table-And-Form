import React from 'react';

const tableHead = [
    {
        name: "Name"
    },
    {
        name: "Email"
    },
    {
        name: "Action"
    }
];

const userData = [
    {
        name: "Valla",
        email: "kjfa",
        action: "active"
    }
]

const Table = () => {
    return (
        <table className='border border-collapse w-full mt-6'>
            <thead>
                <tr className='bg-gray-300'>
                    {tableHead.map((data, index) => (
                        <th key={index}
                            className='px-4 py-2 border border-collapse border-gray-400'
                        >{data.name}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {userData.map((data) => (
                    <tr>
                        <td>
                            {data.name}
                        </td>
                        <td>
                            {data.email}
                        </td>
                        <td>
                            {data.action}
                        </td>
                    </tr>
                ))}
            </tbody>

        </table>
    )
}

export default Table