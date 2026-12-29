import { defineConfig } from 'vitepress'

export default defineConfig({
    lang: 'vi-VN',
    title: 'Daily Interview - Cẩm nang phỏng vấn',
    description: 'Cẩm nang phỏng vấn nhỏ mà ai đi phỏng vấn cũng nên đọc qua một lượt',
    base: '/daily-interview/',
    ignoreDeadLinks: 'localhostLinks',

    themeConfig: {
        siteTitle: 'Daily Interview',
        docFooter: { prev: 'Trang trước', next: 'Trang sau' },
        darkModeSwitchLabel: 'Giao diện',
        lightModeSwitchTitle: 'Chuyển sang giao diện sáng',
        darkModeSwitchTitle: 'Chuyển sang giao diện tối',
        sidebarMenuLabel: 'Mục lục',
        returnToTopLabel: 'Về đầu trang',
        langMenuLabel: 'Đổi ngôn ngữ',
        notFound: { title: 'KHÔNG TÌM THẤY TRANG', quote: 'Trang bạn tìm không tồn tại hoặc đã bị chuyển đi.', linkLabel: 'về trang chủ', linkText: 'Về trang chủ' },
        nav: [
            { text: 'Trang chủ', link: '/' },
            { text: 'Thuật toán cơ bản', link: '/01-algorithm-basics/' },
            { text: 'Ngôn ngữ lập trình', link: '/02-programming-languages/' },
            { text: 'Kiến thức máy tính', link: '/03-computer-basics/' },
            { text: 'Thuật toán AI', link: '/04-ai-algorithms/' },
            { text: 'Thiết kế hệ thống', link: '/05-system-design/' },
            { text: 'Công nghệ phát triển', link: '/06-development-tech/' },
            { text: 'Kinh nghiệm dự án', link: '/07-project-experience/' },
            { text: 'Phỏng vấn hành vi', link: '/08-behavioral-interview/' },
            { text: 'Kỹ năng phỏng vấn', link: '/09-interview-tips/' },
            { text: 'Tài liệu PDF', link: '/extra/' }
        ],
        sidebar: {
            '/01-algorithm-basics/': [
                {
                    text: 'Thuật toán cơ bản',
                    items: [
                        { text: 'Tổng quan', link: '/01-algorithm-basics/' },
                        {
                            text: 'Cấu trúc dữ liệu',
                            collapsed: false,
                            items: [
                                { text: 'Mảng và chuỗi', link: '/01-algorithm-basics/data-structures/arrays-and-strings' },
                                { text: 'Danh sách liên kết', link: '/01-algorithm-basics/data-structures/linked-lists' },
                                { text: 'Cây và đồ thị', link: '/01-algorithm-basics/data-structures/trees-and-graphs' },
                                { text: 'String', link: '/01-algorithm-basics/data-structures/string' },
                                { text: 'Graph', link: '/01-algorithm-basics/data-structures/graph' }
                            ]
                        },
                        {
                            text: 'Tư tưởng thuật toán',
                            collapsed: false,
                            items: [
                                { text: 'Thuật toán sắp xếp', link: '/01-algorithm-basics/algorithm-concepts/sorting-algorithms' },
                                { text: 'Thuật toán tìm kiếm', link: '/01-algorithm-basics/algorithm-concepts/search-algorithms' },
                                { text: 'Quy hoạch động', link: '/01-algorithm-basics/algorithm-concepts/dynamic-programming' },
                                { text: 'Thuật toán tham lam', link: '/01-algorithm-basics/algorithm-concepts/greedy-algorithms' }
                            ]
                        }
                    ]
                }
            ],
            '/02-programming-languages/': [
                {
                    text: 'Ngôn ngữ lập trình',
                    items: [
                        { text: 'Tổng quan', link: '/02-programming-languages/' },
                        {
                            text: 'Java',
                            collapsed: false,
                            items: [
                                { text: 'Java cơ bản', link: '/02-programming-languages/Java/java-fundamentals' }
                            ]
                        },
                        {
                            text: 'JavaScript',
                            collapsed: false,
                            items: [
                                { text: 'JavaScript cơ bản', link: '/02-programming-languages/JavaScript/javascript-fundamentals' },
                                { text: 'NodeJS', link: '/02-programming-languages/JavaScript/NodeJS' }
                            ]
                        }
                    ]
                }
            ],
            '/03-computer-basics/': [
                {
                    text: 'Kiến thức máy tính',
                    items: [
                        { text: 'Tổng quan', link: '/03-computer-basics/' },
                        {
                            text: 'Hệ điều hành',
                            collapsed: false,
                            items: [
                                { text: 'Tiến trình và luồng', link: '/03-computer-basics/operating-system/processes-and-threads' }
                            ]
                        },
                        {
                            text: 'Mạng máy tính',
                            collapsed: false,
                            items: [
                                { text: 'Giao thức mạng', link: '/03-computer-basics/computer-network/network-protocols' },
                                { text: 'Giao thức HTTP', link: '/03-computer-basics/computer-network/http-protocol' }
                            ]
                        },
                        {
                            text: 'Cơ sở dữ liệu',
                            collapsed: false,
                            items: [
                                { text: 'SQL cơ bản', link: '/03-computer-basics/database/sql-fundamentals' }
                            ]
                        },
                        {
                            text: 'Toán cơ sở',
                            collapsed: false,
                            items: [
                                { text: 'Xác suất thống kê', link: '/03-computer-basics/mathematics/probability-statistics' },
                                { text: 'Toán rời rạc', link: '/03-computer-basics/mathematics/discrete-mathematics' }
                            ]
                        }
                    ]
                }
            ],
            '/04-ai-algorithms/': [
                {
                    text: 'Thuật toán AI',
                    items: [
                        { text: 'Tổng quan', link: '/04-ai-algorithms/' },
                        {
                            text: 'Machine learning',
                            collapsed: false,
                            items: [
                                {
                                    text: 'Lý thuyết nền tảng',
                                    collapsed: false,
                                    items: [
                                        { text: 'Machine learning cơ bản', link: '/04-ai-algorithms/machine-learning/fundamentals/ml-fundamentals' },
                                        { text: 'Overfitting và underfitting', link: '/04-ai-algorithms/machine-learning/fundamentals/overfitting-underfitting' },
                                        { text: 'Gradient descent', link: '/04-ai-algorithms/machine-learning/fundamentals/gradient-descent' },
                                        { text: 'HMM', link: '/04-ai-algorithms/machine-learning/fundamentals/HMM' },
                                        { text: 'CRF', link: '/04-ai-algorithms/machine-learning/fundamentals/CRF' },
                                        { text: 'Prophet', link: '/04-ai-algorithms/machine-learning/fundamentals/Prophet' }
                                    ]
                                },
                                {
                                    text: 'Học có giám sát',
                                    collapsed: false,
                                    items: [
                                        { text: 'Hồi quy tuyến tính + hồi quy logistic', link: '/04-ai-algorithms/machine-learning/supervised-learning/linear-logistic-regression' },
                                        { text: 'Cây quyết định', link: '/04-ai-algorithms/machine-learning/supervised-learning/DecisionTree' },
                                        { text: 'SVM', link: '/04-ai-algorithms/machine-learning/supervised-learning/SVM' },
                                        { text: 'Naive Bayes', link: '/04-ai-algorithms/machine-learning/supervised-learning/NaiveBayes' },
                                        { text: 'kNN', link: '/04-ai-algorithms/machine-learning/supervised-learning/kNN' }
                                    ]
                                },
                                {
                                    text: 'Học không giám sát',
                                    collapsed: false,
                                    items: [
                                        { text: 'K-means', link: '/04-ai-algorithms/machine-learning/unsupervised-learning/kmeans' }
                                    ]
                                },
                                {
                                    text: 'Ensemble learning',
                                    collapsed: false,
                                    items: [
                                        { text: 'Ensemble learning cơ bản', link: '/04-ai-algorithms/machine-learning/ensemble-learning/EnsembleLearning' },
                                        { text: 'Random forest', link: '/04-ai-algorithms/machine-learning/ensemble-learning/RandomForest' },
                                        { text: 'AdaBoost', link: '/04-ai-algorithms/machine-learning/ensemble-learning/Adaboost' },
                                        { text: 'XGBoost', link: '/04-ai-algorithms/machine-learning/ensemble-learning/XGBoost' },
                                        { text: 'LightGBM', link: '/04-ai-algorithms/machine-learning/ensemble-learning/LightGBM' },
                                        { text: 'CatBoost', link: '/04-ai-algorithms/machine-learning/ensemble-learning/Catboost' },
                                        { text: 'Tree Embedding', link: '/04-ai-algorithms/machine-learning/ensemble-learning/TreeEmbedding' }
                                    ]
                                },
                                {
                                    text: 'Đánh giá mô hình',
                                    collapsed: false,
                                    items: [
                                        { text: 'Chỉ số đánh giá', link: '/04-ai-algorithms/machine-learning/model-evaluation/metrics' },
                                        { text: 'A/B testing', link: '/04-ai-algorithms/machine-learning/model-evaluation/ABTest' }
                                    ]
                                }
                            ]
                        },
                        {
                            text: 'Thị giác máy tính',
                            collapsed: false,
                            items: [
                                { text: 'CV cơ bản', link: '/04-ai-algorithms/computer-vision/cv-fundamentals' },
                                { text: 'Phát hiện đối tượng', link: '/04-ai-algorithms/computer-vision/object-detection' }
                            ]
                        },
                        {
                            text: 'Xử lý ngôn ngữ tự nhiên',
                            collapsed: false,
                            items: [
                                { text: 'Cách biểu diễn văn bản', link: '/04-ai-algorithms/nlp/text-representation' },
                                { text: 'Mô hình deep learning', link: '/04-ai-algorithms/nlp/deep-learning-models' }
                            ]
                        },
                        {
                            text: 'Hệ thống gợi ý',
                            collapsed: false,
                            items: [
                                { text: 'Lọc cộng tác', link: '/04-ai-algorithms/recommendation/collaborative_filtering' },
                                { text: 'DeepFM', link: '/04-ai-algorithms/recommendation/deepfm' },
                                { text: 'GBDT+LR', link: '/04-ai-algorithms/recommendation/gbdt_lr' }
                            ]
                        },
                        {
                            text: 'Mô hình ngôn ngữ lớn',
                            collapsed: false,
                            items: [
                                { text: 'Câu hỏi phỏng vấn LLM', link: '/04-ai-algorithms/llm/llm-interview-questions' }
                            ]
                        }
                    ]
                }
            ],
            '/05-system-design/': [
                {
                    text: 'Thiết kế hệ thống',
                    items: [
                        { text: 'Tổng quan', link: '/05-system-design/' }
                    ]
                }
            ],
            '/06-development-tech/': [
                {
                    text: 'Công nghệ phát triển',
                    items: [
                        { text: 'Tổng quan', link: '/06-development-tech/' },
                        {
                            text: 'Phát triển frontend',
                            collapsed: false,
                            items: [
                                { text: 'HTML & CSS', link: '/06-development-tech/frontend/HTML_CSS' },
                                { text: 'CSS nâng cao', link: '/06-development-tech/frontend/css-advanced' },
                                { text: 'Framework frontend', link: '/06-development-tech/frontend/frontend-frameworks' }
                            ]
                        },
                        {
                            text: 'Big data',
                            collapsed: false,
                            items: [
                                { text: 'Hệ sinh thái Hadoop', link: '/06-development-tech/big-data/hadoop-ecosystem' },
                                { text: 'MapReduce', link: '/06-development-tech/big-data/mapreduce' },
                                { text: 'Câu hỏi phỏng vấn big data', link: '/06-development-tech/big-data/big-data-interview' },
                                { text: 'Tổng quan big data', link: '/06-development-tech/big-data/' }
                            ]
                        }
                    ]
                }
            ],
            '/07-project-experience/': [
                {
                    text: 'Kinh nghiệm dự án',
                    items: [
                        { text: 'Tổng quan', link: '/07-project-experience/' }
                    ]
                }
            ],
            '/08-behavioral-interview/': [
                {
                    text: 'Phỏng vấn hành vi',
                    items: [
                        { text: 'Tổng quan', link: '/08-behavioral-interview/' }
                    ]
                }
            ],
            '/extra/': [
                {
                    text: 'Tài liệu PDF',
                    items: [
                        { text: 'Tổng quan', link: '/extra/' },
                        { text: 'Hướng dẫn Docker chi tiết', link: '/extra/docker' }
                    ]
                }
            ],
            '/09-interview-tips/': [
                {
                    text: 'Kỹ năng phỏng vấn',
                    items: [
                        { text: 'Tổng quan', link: '/09-interview-tips/' },
                        { text: 'Phỏng vấn thử', link: '/09-interview-tips/mock-interview' }
                    ]
                }
            ]
        },
        search: {
            provider: 'local',
            options: { translations: { button: { buttonText: 'Tìm kiếm', buttonAriaLabel: 'Tìm kiếm' },
                modal: { noResultsText: 'Không có kết quả cho', resetButtonTitle: 'Xoá từ khoá', displayDetails: 'Hiện chi tiết',
                    footer: { selectText: 'chọn', navigateText: 'di chuyển', closeText: 'đóng' } } } }
        },
        editLink: {
            pattern: 'https://github.com/datawhalechina/daily-interview/edit/master/docs/:path',
            text: 'Sửa bản gốc (tiếng Trung) trên GitHub'
        },
        socialLinks: [
            { icon: 'github', link: 'https://github.com/datawhalechina/daily-interview' }
        ],
        outline: {
            level: [2, 3],
            label: 'Trên trang này'
        }
    },
    markdown: {
        theme: {
            light: 'github-light',
            dark: 'github-dark'
        },
        lineNumbers: true,
        math: true,
        languages: [
            'javascript',
            'typescript',
            'python',
            'java',
            'c',
            'cpp',
            'sql',
            'bash',
            'shell',
            'json',
            'yaml',
            'xml',
            'html',
            'css',
            'markdown'
        ],
        languageAlias: {
            'int': 'c',
            'mysql': 'sql'
        }
    },
    vite: {
        server: {
            fs: {
                allow: ['..']
            }
        }
    }
})