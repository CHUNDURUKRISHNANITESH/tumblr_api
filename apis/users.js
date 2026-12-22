//export default function handler(req, res) {

    // const users = [
    //     {
    //         id: "1",
    //         name: "pavan",
    //         image: "image_url"
    //     },
    //     {
    //         id: "2",
    //         name: "iamtejuu",
    //         image: "image_url"
    //     }
    // ];

    // const users = [
    //     {
    //         id: '1',
    //         name: 'pavan',
    //         image: "https://images.unsplash.com/photo-1767211808524-67b995a160b1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDExNTB8dG93SlpGc2twR2d8fGVufDB8fHx8fA%3D%3D"
    //     },
    //     {
    //         id: '2',
    //         name: 'iamtejuu ♡',
    //         image: "https://images.unsplash.com/photo-1770034849260-2e67f8f423a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDkxMXx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"
    //     },
    //     {
    //         id: '3',
    //         name: 'harsha gowd',
    //         image: "https://images.unsplash.com/photo-1782944440224-f89228cf5416?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE3MXx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"
    //     },
    //     {
    //         id: '4',
    //         name: 'sairohith',
    //         image: "https://plus.unsplash.com/premium_photo-1666184127688-ed05d3fd3af4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDI1OHx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"
    //     },
    //     {
    //         id: '5',
    //         name: 'Tarun_Kumar_G...',
    //         image: "https://images.unsplash.com/photo-1779021360356-a92444d0a3a9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDQzNnx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"
    //     },
    //     {
    //         id: '6',
    //         name: 'Sumanth Goud',
    //         image: "https://images.unsplash.com/photo-1777838186978-0904ba1d59bc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE5OHx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"
    //     },
    //     {
    //         id: '7',
    //         name: 'Amit',
    //         image: "https://plus.unsplash.com/premium_photo-1779749454595-115955f1f2a8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDM3NHx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"
    //     },
    //     {
    //         id: '8',
    //         name: 'Sara',
    //         image: "https://images.unsplash.com/photo-1778110827897-6dc6b6f7c988?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDQ3M3x0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"

    //     },
    //     {
    //         id: '9',
    //         name: 'John',
    //         image: "https://plus.unsplash.com/premium_photo-1756147641535-6232626a4cb8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDUwMnx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"
    //     },
    //     {
    //         id: '10',
    //         name: 'Rahul',
    //         image: "https://images.unsplash.com/photo-1768489038517-f598ac5d0b45?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDUzMnx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"
    //     },
    //     {
    //         id: '11',
    //         name: 'Amit',
    //         image: "https://images.unsplash.com/photo-1775831726736-3369f057988a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDYzM3x0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"
    //     },
    //     {
    //         id: '12',
    //         name: 'Thanuja',
    //         image: "https://images.unsplash.com/photo-1775563622936-2bac8f284416?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDY1MXx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"
    //     },
    //     {
    //         id: '13',
    //         name: 'Ritu',
    //         image: "https://images.unsplash.com/photo-1773243086577-5a98bc868a2f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDU5NHx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"
    //     },
    //     {
    //         id: '14',
    //         name: 'Rahul',
    //         image: "https://images.unsplash.com/photo-1770954179855-0871734fb34a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDc4NXx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"
    //     },
    //     {
    //         id: '15',
    //         name: 'Roja',
    //         image: "https://images.unsplash.com/photo-1774991061995-9bef4c333de4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDY2N3x0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"
    //     },
    //     {
    //         id: '16',
    //         name: 'Yeswanth',
    //         image: "https://images.unsplash.com/photo-1772133970786-6a290959d4ed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDg2MHx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"
    //     },
    //     {
    //         id: '17',
    //         name: 'Raj',
    //         image: "https://images.unsplash.com/photo-1708024587407-73445142b5a8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDY5Nnx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"
    //     },
    //     {
    //         id: '18',
    //         name: 'krish',
    //         image: "https://images.unsplash.com/photo-1772450236019-7b1c970b57ad?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDgzNnx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8"
    //     },
    // ];

//     res.status(200).json(users);
// }