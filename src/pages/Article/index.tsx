import { Link } from 'react-router-dom'
import { Card, Breadcrumb, Form, Button, Radio, DatePicker, Select } from 'antd'
import locale from 'antd/es/date-picker/locale/zh_CN'
import { Table, Tag, Space } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { EditOutlined, DeleteOutlined } from '@ant-design/icons'
import useChannel from '@/hooks/useChannel'
import { getArticleListAPI } from '@/apis/article'
import { useState, useEffect } from 'react'
import { deleteArticleAPI } from '@/apis/article'
import { Popconfirm } from 'antd'
import img404 from '@/assets/error.png'
import { useNavigate } from 'react-router-dom'

//定义文章列表的接口
interface ArticleItem {
  id: string
  title: string
  cover: {
    images: string[]
  }
  pubdate: string
  read_count: number
  comment_count: number
  like_count: number
  status: number
}


const { Option } = Select
const { RangePicker } = DatePicker

const Article = () => {
  // 1. 调用获取频道列表的函数
  const channels = useChannel()
  // 2. 调用获取文章列表的函数
  const navigate = useNavigate()

  //准备列数据
   const columns: ColumnsType<ArticleItem> = [
    {
      title: '封面',
      dataIndex: 'cover',
      width: 120,
      render: cover => {
        return <img src={cover.images[0] || img404} width={80} height={60} alt="" />
      }
    },
    {
      title: '标题',
      dataIndex: 'title',
      width: 220
    },
    {
      title: '状态',
      dataIndex: 'status',
      //data - 后端返回的状态
      render: data => data === 1 ? <Tag color="green">待审核</Tag> : <Tag color="red">审核通过</Tag>
    },
    {
      title: '发布时间',
      dataIndex: 'pubdate'
    },
    {
      title: '阅读数',
      dataIndex: 'read_count'
    },
    {
      title: '评论数',
      dataIndex: 'comment_count'
    },
    {
      title: '点赞数',
      dataIndex: 'like_count'
    },
    {
      title: '操作',
      render: data => {
        return (
          <Space size="middle">
            {/*编辑文章的跳转并携带id参数 */}
            <Button type="primary" shape="circle" icon={<EditOutlined />} onClick={() => navigate(`/publish?id=${data.id}`)} />
             <Popconfirm
              title="确认删除该条文章吗?"
              onConfirm={() => delArticle(data)}
              okText="确认"
              cancelText="取消"
            >
              <Button
                type="primary"
                danger
                shape="circle"
                icon={<DeleteOutlined />}
              />
            </Popconfirm>
          </Space>
        )
      }
    }
  ]
  //筛选功能
  //1.准备参数
  const [reqData, setReqData] = useState({
    status: '',
    channel_id: '',
    begin_pubdate: '',
    end_pubdate: '',
    page: 1,
    per_page: 4,
  })

  //获取文章列表
  const [count, setCount] = useState(0)
  const [list, setList] = useState<ArticleItem[]>([])
  useEffect(() => {
   async function getList(){
    const res = await getArticleListAPI(reqData as any)
    setList(res.data.results)
    setCount(res.data.total_count)
   }
   getList()
  }, [reqData])

  //1.筛选功能
  const onFinish = (formValue: any) => {
   console.log(formValue)
   setReqData({
    ...reqData,
    status: formValue.status,
    channel_id: formValue.channel_id,
    begin_pubdate: formValue.date[0]?.format('YYYY-MM-DD'),
    end_pubdate: formValue.date[1]?.format('YYYY-MM-DD'),
   })
  }

  //2. 分页功能
  const onPageChange = (page: number) => {
    setReqData({
      ...reqData,
      page
    })
  }

  //3. 删除文章
  const delArticle = async (data: ArticleItem) => {
    await deleteArticleAPI({ id: data.id })
    //删除成功后 刷新列表
    setReqData({
      ...reqData,
      per_page: 10
    })
  }

  return (
    <div>
      <Card
        title={
          <Breadcrumb items={[
            { title: <Link to={'/'}>首页</Link> },
            { title: '文章列表' },
          ]} />
        }
        style={{ marginBottom: 20 }}
      >
        <Form initialValues={{ status: '' }} onFinish={onFinish}>
          <Form.Item label="状态" name="status">
            <Radio.Group>
              <Radio value={''}>全部</Radio>
              <Radio value={0}>草稿</Radio>
              <Radio value={2}>审核通过</Radio>
            </Radio.Group>
          </Form.Item>

          <Form.Item label="频道" name="channel_id">
            <Select
              placeholder="请选择文章频道"
              style={{ width: 120 }}
            >
              {
                channels.map(item => (
                  <Option key={item.id} value={item.id}>
                    {item.name}
                  </Option>
                ))
              }
            </Select>
          </Form.Item>

          <Form.Item label="日期" name="date">
            {/* 传入locale属性 控制中文显示*/}
            <RangePicker locale={locale}></RangePicker>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ marginLeft: 40 }}>
              筛选
            </Button>
          </Form.Item>
        </Form>
      </Card>
      <Card title={`根据筛选条件共查询到 ${count} 条结果：`}>
        <Table rowKey="id" columns={columns} dataSource={list} pagination={{
          total: count,
          pageSize: reqData.per_page,
          onChange: onPageChange
        }}/>
      </Card>
    </div>
  )
}

export default Article