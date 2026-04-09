<template>
  <div class="page-container">
    <div class="page-header">
      <div class="header-content">
        <h1 class="page-title">
          <AppstoreOutlined />
          物料品类管理
        </h1>
        <p class="page-description">管理物料品类和分类结构</p>
      </div>
      <a-button
        type="primary"
        size="large"
        @click="handleAdd"
        class="btn-modern"
      >
        <template #icon><PlusOutlined /></template>
        新建品类
      </a-button>
    </div>

    <a-card class="table-card" :bordered="false">
      <a-table
        :columns="columns"
        :data-source="data?.list || []"
        :loading="loading"
        :pagination="{
          current: pagination.page,
          pageSize: pagination.pageSize,
          total: data?.total || 0,
          showTotal: (total: number) => `共 ${total} 条`,
          showSizeChanger: true,
          showQuickJumper: true,
          onChange: handlePageChange,
          onShowSizeChange: handlePageChange,
        }"
        row-key="id"
        class="table-modern"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'parentId'">
            {{ getParentName(record.parentId) }}
          </template>
          <template v-else-if="column.key === 'action'">
            <a-space :size="4">
              <a-button
                type="link"
                size="small"
                @click="handleEdit(record)"
                class="action-btn"
              >
                编辑
              </a-button>
              <a-button
                type="link"
                size="small"
                danger
                @click="handleDelete(record)"
                class="action-btn"
              >
                删除
              </a-button>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <a-modal
      v-model:open="modalVisible"
      :title="modalTitle"
      @ok="handleSubmit"
      @cancel="handleCancel"
      width="800px"
      :maskClosable="false"
      class="modal-modern"
      :confirmLoading="submitting"
    >
      <MaterialCategoryForm
        ref="formRef"
        v-model="formData"
        :parent-categories="data?.list || []"
      />
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { Modal } from "ant-design-vue";
import { PlusOutlined, AppstoreOutlined } from "@ant-design/icons-vue";
import {
  useMaterialCategoryList,
  useCreateMaterialCategory,
  useUpdateMaterialCategory,
  useDeleteMaterialCategory,
  type MaterialCategory,
} from "@hooks/useMaterialCategories";
import { MaterialCategoryForm } from "@scm/business-components";
import { toast } from "@utils/toast";

const columns = [
  { title: "品类名称", dataIndex: "name", key: "name", width: 150 },
  { title: "品类编码", dataIndex: "code", key: "code", width: 120 },
  { title: "父级品类", key: "parentId", width: 150 },
  {
    title: "描述",
    dataIndex: "description",
    key: "description",
    ellipsis: true,
  },
  { title: "操作", key: "action", width: 150, align: "center", fixed: "right" },
];

const pagination = ref({ page: 1, pageSize: 10 });
const modalVisible = ref(false);
const modalTitle = ref("新建品类");
const formData = ref<Partial<MaterialCategory>>({});
const formRef = ref();
const submitting = ref(false);

const { data, loading, execute: fetchList } = useMaterialCategoryList();
const { execute: createCategory } = useCreateMaterialCategory({
  onSuccess: () => {
    submitting.value = false;
    toast.success("创建成功", "品类信息已保存");
    modalVisible.value = false;
    fetchList({
      page: pagination.value.page,
      pageSize: pagination.value.pageSize,
    });
  },
  onError: (error: any) => {
    submitting.value = false;
    toast.error("创建失败", error.response?.data?.message || "请检查输入信息");
  },
});
const { execute: updateCategory } = useUpdateMaterialCategory({
  onSuccess: () => {
    submitting.value = false;
    toast.success("更新成功", "品类信息已更新");
    modalVisible.value = false;
    fetchList({
      page: pagination.value.page,
      pageSize: pagination.value.pageSize,
    });
  },
  onError: (error: any) => {
    submitting.value = false;
    toast.error("更新失败", error.response?.data?.message || "请检查输入信息");
  },
});
const { execute: deleteCategory } = useDeleteMaterialCategory({
  onSuccess: () => {
    toast.success("删除成功", "品类信息已删除");
    fetchList({
      page: pagination.value.page,
      pageSize: pagination.value.pageSize,
    });
  },
  onError: (error: any) => {
    toast.error("删除失败", error.response?.data?.message || "删除操作失败");
  },
});

onMounted(() => {
  fetchList({
    page: pagination.value.page,
    pageSize: pagination.value.pageSize,
  });
});

const getParentName = (parentId: string | null) => {
  if (!parentId) return "-";
  const parent = data.value?.list.find((c) => c.id === parentId);
  return parent?.name || "-";
};

const handlePageChange = (page: number, pageSize: number) => {
  pagination.value = { page, pageSize };
  fetchList({ page, pageSize });
};

const handleAdd = () => {
  modalTitle.value = "新建品类";
  formData.value = {};
  modalVisible.value = true;
};

const handleEdit = (record: MaterialCategory) => {
  modalTitle.value = "编辑品类";
  formData.value = { ...record };
  modalVisible.value = true;
};

const handleDelete = (record: MaterialCategory) => {
  Modal.confirm({
    title: "确认删除",
    content: `确定要删除品类 "${record.name}" 吗？此操作不可恢复。`,
    okText: "确认删除",
    cancelText: "取消",
    okType: "danger",
    onOk: () => {
      deleteCategory(record.id);
    },
  });
};

const handleSubmit = async () => {
  try {
    await formRef.value?.validate();
    submitting.value = true;
    const values = formRef.value?.getFieldsValue();
    if (formData.value.id) {
      await updateCategory(formData.value.id, values);
    } else {
      await createCategory(values);
    }
  } catch (error) {
    submitting.value = false;
  }
};

const handleCancel = () => {
  modalVisible.value = false;
  formData.value = {};
};
</script>

<style scoped>
.page-container {
  max-width: 1400px;
  margin: 0 auto;
}
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
  padding: 0 4px;
}
.header-content {
  flex: 1;
}
.page-title {
  font-size: 24px;
  font-weight: 700;
  color: #262626;
  margin: 0 0 8px 0;
  display: flex;
  align-items: center;
  gap: 12px;
}
.page-description {
  font-size: 14px;
  color: #8c8c8c;
  margin: 0;
}
.table-card {
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  border: 1px solid #f0f0f0;
}
.action-btn {
  padding: 0 8px;
  height: 28px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.modal-modern :deep(.ant-modal-header) {
  border-bottom: 1px solid #f0f0f0;
  padding: 20px 24px;
}
.modal-modern :deep(.ant-modal-title) {
  font-size: 18px;
  font-weight: 600;
}
.modal-modern :deep(.ant-modal-body) {
  padding: 24px;
}
</style>
