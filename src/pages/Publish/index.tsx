import {
    Card,
    Breadcrumb,
    Form,
    Button,
    Input,
    Space,
    Radio,
    Upload,
    Select,
    type UploadFile,
    type UploadProps,
    type RadioChangeEvent
} from 'antd'
import { Link } from 'react-router-dom'
import { PlusOutlined } from '@ant-design/icons'
import './index.scss'
import ReactQuill from 'react-quill-new'
import 'react-quill-new/dist/quill.snow.css'
// 引入获取频道列表的自定义 Hook
import useChannel from '@/hooks/useChannel'

import { useState, useRef, useEffect } from 'react'
import { message } from 'antd'
import { submitArticleAPI, updateArticleAPI,getArticleDetailAPI } from '@/apis/article'
import { useSearchParams } from 'react-router-dom'




//定义表单数据接口
export interface FormValue {
    title: string
    channel_id: number
    content: string
    id?: string
    cover: {
        type: number
        images: string[]
    }
}


const { Option } = Select

const Publish = () => {
    // 1. 调用获取频道列表的函数
    const channels = useChannel()

    // 3. 定义提交表单的函数
    async function onFinish(formValue: FormValue) {
        // console.log(formValue)
        //校验一下封面的类型是不是和图片的数量是不是匹配的
        if (imageType !== imageList.length) {
            message.error('封面类型和图片数量不匹配')
            return
        }

        const { title, channel_id, content } = formValue
        //1. 按照接口文档的格式去处理一下收集到的表单数据
        const reqData: FormValue = {
            title: title,
            content: content,
            channel_id: channel_id,
            cover: {
                type: imageType, //当前的封面模式
                images: imageList.map(item => {
                    if (item.response) {
                        return item.response.data.url
                    } else {
                        return item.url
                    }
                }) as string[] //上传的图片列表
            },
        }
        //2. 调用接口提交文章
        if (articleId) {
            // 编辑模式：在请求体中添加 id 并调用更新接口
            await updateArticleAPI({ ...reqData, id: articleId })
            message.success('更新文章成功')
        } else {
            // 新增模式：直接调用提交接口
            await submitArticleAPI(reqData)
            message.success('发布文章成功')
        } 
    }

    // 4. 定义上传图片的函数
    const [imageList, setImageList] = useState<UploadFile[]>([])
    // 使用 useRef 暂存所有的图片
    const cacheImageList = useRef<UploadFile[]>([])
    const onUploadChange: UploadProps['onChange'] = (infoList) => {
        console.log(infoList)
        setImageList(infoList.fileList)
        // 把图片列表存入仓库
        cacheImageList.current = infoList.fileList
    }

    // 5. 定义封面类型的状态变量
    const [imageType, setImageType] = useState(1)
    const onTypeChange = (e: RadioChangeEvent) => {
        const type = Number(e.target.value)
        setImageType(type)
        if (type === 1) {
            // 如果是单图模式，就从仓库里取第一张图，以数组的形式存入fileList
            const firstImg = cacheImageList.current[0] ? [cacheImageList.current[0]] : []
            setImageList(firstImg)
        } else if (type === 3) {
            // 如果是三图模式，就把仓库里所有的图片，以数组的形式存入fileList
            setImageList(cacheImageList.current)
        } else if (type === 0) {
            // 如果是无图模式，清空 fileList
            setImageList([])
        }
    }
    //回填数据
    const [searchParams] = useSearchParams()
    const articleId = searchParams.get('id')
    //获取实例
    const [form] = Form.useForm()
    useEffect(() => {
      async function getArticleDetail() {
        if (!articleId) return
        const res = await getArticleDetailAPI(articleId)
        form.setFieldsValue({
            ...res.data,
            type: res.data.cover.type
        })
        //实现图片的回填
        //回填图片列表
        setImageType(res.data.cover.type)
        //显示图片
        const formattedImageList = res.data.cover.images.map((url: string) => {
            return { url }
        })
        setImageList(formattedImageList)
        // 【关键修复】同步更新暂存仓库，防止切换封面类型时数据丢失
        cacheImageList.current = formattedImageList
      }
      //之后有id的时候才能会调用
     if(articleId) {
        getArticleDetail()
    }
    }, [articleId, form])
    return (
        <div className="publish">
            <Card
                title={
                    <Breadcrumb items={[
                        { title: <Link to={'/'}>首页</Link> },
                        { title: '发布文章' },
                        { title: `${articleId ? '编辑文章' : '发布文章'}` }
                    ]}
                    />
                }
            >
                <Form
                    labelCol={{ span: 4 }}
                    wrapperCol={{ span: 16 }}
                    initialValues={{ type: 1 }}
                    onFinish={onFinish}
                    form= {form}
                >
                    <Form.Item
                        label="标题"
                        name="title"
                        rules={[{ required: true, message: '请输入文章标题' }]}
                    >
                        <Input placeholder="请输入文章标题" style={{ width: 400 }} />
                    </Form.Item>
                    <Form.Item
                        label="频道"
                        name="channel_id"
                        rules={[{ required: true, message: '请选择文章频道' }]}
                    >
                        <Select placeholder="请选择文章频道" style={{ width: 400 }}>
                            {
                                channels.map(item => (
                                    <Option key={item.id} value={item.id}>
                                        {item.name}
                                    </Option>
                                ))
                            }
                        </Select>
                    </Form.Item>
                    {/* 文章的封面 */}
                    <Form.Item label="封面">
                        <Form.Item name="type">
                            <Radio.Group onChange={onTypeChange}>
                                <Radio value={1}>单图</Radio>
                                <Radio value={3}>三图</Radio>
                                <Radio value={0}>无图</Radio>
                            </Radio.Group>
                        </Form.Item>
                        {/* listType: 封面的展示方式 showUploadList:控制显示的上传列表*/}
                        {/* name: 指定后端接口收到图片时的参数名 action: 上传图片的接口地址 */}
                        {imageType > 0 &&
                            <Upload
                                name="image"
                                listType="picture-card"
                                className="avatar-uploader"
                                showUploadList
                                action={'http://geek.itheima.net/v1_0/upload'}
                                onChange={onUploadChange}
                                maxCount={imageType}
                                multiple={imageType > 1}
                                fileList={imageList}
                            >
                                <div style={{ marginTop: 8 }}>
                                    <PlusOutlined />
                                </div>
                            </Upload>}
                    </Form.Item>
                    <Form.Item
                        label="内容"
                        name="content"
                        rules={[{ required: true, message: '请输入文章内容' }]}
                    >
                        <ReactQuill
                            className="publish-quill"
                            theme="snow"
                            placeholder="请输入文章内容"
                        />
                    </Form.Item>

                    <Form.Item wrapperCol={{ offset: 4 }}>
                        <Space>
                            <Button size="large" type="primary" htmlType="submit">
                                发布文章
                            </Button>
                        </Space>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    )
}

export default Publish