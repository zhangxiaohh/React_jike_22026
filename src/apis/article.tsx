//封装和文章相关的接口函数
import { http } from "@/utils"
import type { FormValue } from "@/pages/Publish"



// 1. 获取频道列表
export function getChannelAPI () {
  return http({
    url: '/channels',
    method: 'GET'
  })
}

//2. 提交文章表单
export function submitArticleAPI (data: FormValue) {
  return http({
    url: '/mp/articles?draft=false',
    method: 'POST',
    data
  })
}

//3. 获取文章列表
export function getArticleListAPI (params: {
  page: number
  page_size: number
  channel_id?: number
  begin_pubdate?: string
  end_pubdate?: string
  status?: string
}) {
  return http({
    url: '/mp/articles',
    method: 'GET',
    params
  })
}

//4.删除文章分页
export function deleteArticleAPI (data: {
  id: string
}) {
  return http({
    url: `/mp/articles/${data.id}`,
    method: 'DELETE',
  })
}

//5.获取文章详情
export function getArticleDetailAPI (id: string) {
  return http({
    url: `/mp/articles/${id}`, 
    method: 'GET',
  })
}

//6.更新表单
export function updateArticleAPI (data: FormValue) {
  return http({
    url: `/mp/articles/${data.id}?draft=false`,
    method: 'PUT',
    data
  })
}