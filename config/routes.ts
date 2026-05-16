import component from "@/locales/en-US/component";

export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},
	{
		path: '/quanlysanpham',
		name: 'Quan Ly San Pham',
		component: './QuanLySanPham'
	},
	{
		path: '/bai1',
		name: 'Đoán Số Ngẫu Nhiên',
		component: './DoanSoNgauNhien'
	},
	{
		path: '/bai2',
		name: 'Tiến Độ Học Tập',
		component: './TienDoHocTap'
	},
	{
		path: '/oantuti',
		name: 'Oẳn tù tì',
		component: './OanTuTi'
	},
	{
		path: '/nganhangcauhoi',
		name: 'Ngân Hàng Câu Hỏi',
		component: './NganHangCauHoi'
	},
	{
		path: '/ungdungdatlichhen',
		name: 'Ứng dụng đặt lịch hẹn',
		component: './UngDungDatLichHen'
	},
	{
		path: '/vanbangtotnghiep',
		name: 'Văn bằng tốt nghiệp',
		component: './VanBangTotNghiep'
	},
	{
		path: '/quanlycaulacbo',
		name: 'Quản lý câu lạc bộ',
		component: './QuanLyCauLacBo'
	},
	{
		path: '/kehoachdulich',
		name: 'Kế hoạch du lịch',
		component: './KeHoachDuLich'
	},
	{
		path: '/quanlykhoahoconline',
		name: 'Quản lý khoá học online',
		component: './QuanLyKhoaHocOnline'
	},
	{
		path: '/blogcanhan',
		name: 'Blog Cá Nhân',
		component: './BlogCaNhan'
	},
	{
		path: '/theodoicongviec',
		name: 'Theo dõi công việc',
		component: './TheoDoiCongViec'
	},

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
