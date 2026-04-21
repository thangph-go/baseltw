import React, { useState, useEffect } from 'react';
import { 
  Tabs, Table, Button, Input, Space, Popconfirm, 
  Tag, Modal, Form, Select, message, Row, Col 
} from 'antd';
import moment from 'moment';
import { IPost, ITag, PostStatus } from './types';
import { 
  getPosts, createPost, updatePost, deletePost, 
  getTags, createTag, deleteTag 
} from './utils/storage';

const { TabPane } = Tabs;
const { Option } = Select;
const { Search } = Input;

const Admin: React.FC = () => {
  const [posts, setPosts] = useState<IPost[]>([]);
  const [tags, setTags] = useState<ITag[]>([]);
  const [loading, setLoading] = useState(false);

  // State cho Form Bài Viết
  const [isPostModalVisible, setIsPostModalVisible] = useState(false);
  const [editingPost, setEditingPost] = useState<IPost | null>(null);
  const [postForm] = Form.useForm();

  const [isTagModalVisible, setIsTagModalVisible] = useState(false);
  const [tagForm] = Form.useForm();

  const fetchData = async () => {
    setLoading(true);
    try {
      const [fetchedPosts, fetchedTags] = await Promise.all([getPosts(), getTags()]);
      setPosts(fetchedPosts);
      setTags(fetchedTags);
    } catch (error) {
      message.error('Lỗi khi tải dữ liệu');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenPostModal = (post?: IPost) => {
    if (post) {
      setEditingPost(post);
      postForm.setFieldsValue(post);
    } else {
      setEditingPost(null);
      postForm.resetFields();
    }
    setIsPostModalVisible(true);
  };

  const handleSavePost = async () => {
    try {
      const values = await postForm.validateFields();
      setLoading(true);
      if (editingPost) {
        await updatePost(editingPost.id, values);
        message.success('Cập nhật bài viết thành công!');
      } else {
        await createPost(values);
        message.success('Thêm bài viết thành công!');
      }
      setIsPostModalVisible(false);
      fetchData(); // Refresh data
    } catch (error) {
      console.log('Validation Failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePost = async (id: string) => {
    setLoading(true);
    await deletePost(id);
    message.success('Đã xóa bài viết');
    fetchData();
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editingPost) {
      const title = e.target.value;
      const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
      postForm.setFieldsValue({ slug });
    }
  };

  const postColumns = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      render: (text: string) => <b>{text}</b>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      filters: [
        { text: 'Đã đăng', value: 'published' },
        { text: 'Bản nháp', value: 'draft' },
      ],
      onFilter: (value: string | number | boolean, record: IPost) => record.status === value,
      render: (status: PostStatus) => (
        <Tag color={status === 'published' ? 'green' : 'default'}>
          {status === 'published' ? 'Đã đăng' : 'Bản nháp'}
        </Tag>
      ),
    },
    {
      title: 'Thẻ',
      dataIndex: 'tags',
      key: 'tags',
      render: (postTags: string[]) => (
        <>
          {postTags.map(tag => (
            <Tag color="blue" key={tag}>{tag}</Tag>
          ))}
        </>
      ),
    },
    {
      title: 'Lượt xem',
      dataIndex: 'viewCount',
      key: 'viewCount',
      sorter: (a: IPost, b: IPost) => a.viewCount - b.viewCount,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: number) => moment(date).format('DD/MM/YYYY HH:mm'),
      sorter: (a: IPost, b: IPost) => a.createdAt - b.createdAt,
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: IPost) => (
        <Space size="middle">
          <Button type="link" onClick={() => handleOpenPostModal(record)}>Sửa</Button>
          <Popconfirm
            title="Bạn có chắc chắn muốn xóa bài viết này?"
            onConfirm={() => handleDeletePost(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button type="link" danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleSaveTag = async () => {
    try {
      const values = await tagForm.validateFields();
      setLoading(true);
      await createTag(values);
      message.success('Thêm thẻ thành công!');
      setIsTagModalVisible(false);
      tagForm.resetFields();
      fetchData();
    } catch (error) {
      console.log('Validation Failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTag = async (id: string) => {
    setLoading(true);
    await deleteTag(id);
    message.success('Đã xóa thẻ');
    fetchData();
  };

  const tagColumns = [
    { title: 'Tên thẻ', dataIndex: 'name', key: 'name' },
    { title: 'Slug', dataIndex: 'slug', key: 'slug' },
    {
      title: 'Số bài viết',
      key: 'postCount',
      render: (_: any, record: ITag) => {
        const count = posts.filter(p => p.tags.includes(record.slug)).length;
        return <Tag color="purple">{count} bài viết</Tag>;
      }
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: ITag) => (
        <Popconfirm
          title="Bạn có chắc chắn muốn xóa thẻ này?"
          onConfirm={() => handleDeleteTag(record.id)}
        >
          <Button type="link" danger>Xóa</Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2>Quản trị hệ thống</h2>
      
      <Tabs defaultActiveKey="1">
        <TabPane tab="Quản lý bài viết" key="1">
          <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
            <Search 
              placeholder="Tìm kiếm tiêu đề bài viết..." 
              style={{ width: 300 }} 
            />
            <Button type="primary" onClick={() => handleOpenPostModal()}>
              + Thêm bài viết
            </Button>
          </div>
          
          <Table 
            columns={postColumns} 
            dataSource={posts} 
            rowKey="id" 
            loading={loading}
            pagination={{ pageSize: 8 }}
          />
        </TabPane>

        <TabPane tab="Quản lý thẻ (Tags)" key="2">
          <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'flex-end' }}>
            <Button type="primary" onClick={() => setIsTagModalVisible(true)}>
              + Thêm thẻ mới
            </Button>
          </div>

          <Table 
            columns={tagColumns} 
            dataSource={tags} 
            rowKey="id" 
            loading={loading}
            pagination={{ pageSize: 8 }}
          />
        </TabPane>
      </Tabs>

      <Modal
        title={editingPost ? "Sửa bài viết" : "Thêm bài viết mới"}
        visible={isPostModalVisible}
        onOk={handleSavePost}
        onCancel={() => setIsPostModalVisible(false)}
        width={800}
        confirmLoading={loading}
      >
        <Form form={postForm} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="title" label="Tiêu đề" rules={[{ required: true, message: 'Vui lòng nhập tiêu đề!' }]}>
                <Input onChange={handleTitleChange} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="slug" label="Slug (Đường dẫn)" rules={[{ required: true, message: 'Vui lòng nhập slug!' }]}>
                <Input />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="summary" label="Tóm tắt ngắn">
            <Input.TextArea rows={2} />
          </Form.Item>

          <Form.Item name="content" label="Nội dung (Markdown)" rules={[{ required: true, message: 'Vui lòng nhập nội dung!' }]}>
            <Input.TextArea rows={8} placeholder="Sử dụng cú pháp Markdown..." />
          </Form.Item>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="coverImage" label="URL Ảnh đại diện">
                <Input placeholder="https://..." />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="tags" label="Thẻ (Tags)" rules={[{ required: true, message: 'Chọn ít nhất 1 thẻ!' }]}>
                <Select mode="multiple" placeholder="Chọn thẻ">
                  {tags.map(tag => (
                    <Option key={tag.slug} value={tag.slug}>{tag.name}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="status" label="Trạng thái" initialValue="draft">
                <Select>
                  <Option value="draft">Bản nháp</Option>
                  <Option value="published">Đã đăng</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      <Modal
        title="Thêm thẻ mới"
        visible={isTagModalVisible}
        onOk={handleSaveTag}
        onCancel={() => setIsTagModalVisible(false)}
        confirmLoading={loading}
      >
        <Form form={tagForm} layout="vertical">
          <Form.Item name="name" label="Tên thẻ" rules={[{ required: true, message: 'Vui lòng nhập tên thẻ!' }]}>
            <Input onChange={(e) => {
              // Auto gen slug cho tag
              const slug = e.target.value.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
              tagForm.setFieldsValue({ slug });
            }}/>
          </Form.Item>
          <Form.Item name="slug" label="Slug" rules={[{ required: true, message: 'Vui lòng nhập slug!' }]}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Admin;