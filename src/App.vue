<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="max-w-6xl mx-auto bg-white rounded-lg shadow p-6">
      
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h2 class="text-xl font-bold text-gray-800">职员管理系统</h2>
        
        <div class="flex gap-2">
          <el-input v-model="searchQuery" placeholder="搜索姓名..." clearable class="w-64" />
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button type="success" @click="dialogVisible = true">新增职员</el-button>
        </div>
      </div>

      <el-table :data="filteredTableData" stripe border style="width: 100%">
        <el-table-column prop="date" label="入职日期" width="150" />
        <el-table-column prop="name" label="姓名" width="120" />
        <el-table-column prop="role" label="岗位" width="180">
          <template #default="scope">
            <el-tag :type="scope.row.role === '前端开发' ? 'success' : 'warning'">
              {{ scope.row.role }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="address" label="办公地点" />
        
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="scope">
            <el-button size="small" link type="danger" @click="handleDelete(scope.$index)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-dialog v-model="dialogVisible" title="新增职员信息" width="500px">
        <el-form :model="newEmployee" label-width="80px">
          <el-form-item label="姓名">
            <el-input v-model="newEmployee.name" />
          </el-form-item>
          <el-form-item label="岗位">
            <el-select v-model="newEmployee.role" placeholder="请选择岗位" class="w-full">
              <el-option label="前端开发" value="前端开发" />
              <el-option label="UI设计师" value="UI设计师" />
              <el-option label="产品经理" value="产品经理" />
            </el-select>
          </el-form-item>
        </el-form>
        <template #footer>
          <div class="flex justify-end gap-2">
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" @click="addEmployee">确定</el-button>
          </div>
        </template>
      </el-dialog>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// 1. 定义严谨的职员数据接口（TypeScript 规范）
interface Employee {
  date: string
  name: string
  role: string
  address: string
}

// 2. 使用泛型 ref<Employee[]> 声明响应式数组类型
const tableData = ref<Employee[]>([
  { date: '2026-01-10', name: '张三', role: '前端开发', address: '深圳南山区' },
  { date: '2026-03-15', name: '李四', role: 'UI设计师', address: '广州天河区' },
  { date: '2026-05-20', name: '王五', role: '前端开发', address: '北京海淀区' },
])

const searchQuery = ref<string>('')
const dialogVisible = ref<boolean>(false)

// 3. 声明新增职员对象的响应式数据类型
const newEmployee = ref<Employee>({
  name: '',
  role: '',
  address: '深圳南山区',
  date: new Date().toISOString().split('T')[0] // 默认生成当天日期格式：YYYY-MM-DD
})

// 4. 计算属性：搜索过滤逻辑
const filteredTableData = computed<Employee[]>(() => {
  return tableData.value.filter((item: Employee) => 
    item.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const handleSearch = (): void => {
  // computed 会自动处理联动，这里供后续扩展 API 请求
}

// 5. 删除逻辑（明确参数 index 为数字类型）
const handleDelete = (index: number): void => {
  tableData.value.splice(index, 1)
}

// 6. 确认新增逻辑
const addEmployee = (): void => {
  if (!newEmployee.value.name || !newEmployee.value.role) return
  
  // 使用解构赋值安全地将新对象推入数组
  tableData.value.push({ ...newEmployee.value })
  
  // 关闭弹窗
  dialogVisible.value = false
  
  // 重置表单项
  newEmployee.value.name = ''
  newEmployee.value.role = ''
}
</script>