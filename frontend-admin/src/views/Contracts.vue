<template>
  <div class="page-container">
    <div class="page-header">
      <div class="header-content">
        <h1 class="page-title">
          <FileTextOutlined />
          合同管理
        </h1>
        <p class="page-description">管理合同信息和模板</p>
      </div>
      <a-space>
        <a-button
          size="large"
          @click="handleExportSelected"
          :disabled="!selectedRowKeys.length"
        >
          <template #icon><DownloadOutlined /></template>
          导出模板
        </a-button>
        <a-button
          type="primary"
          size="large"
          @click="handleAdd"
          class="btn-modern"
        >
          <template #icon><PlusOutlined /></template>
          新建合同
        </a-button>
      </a-space>
    </div>

    <a-card class="table-card" :bordered="false">
      <a-table
        :columns="columns"
        :data-source="data?.list || []"
        :loading="loading"
        :scroll="{ x: 1000 }"
        :pagination="{
          current: pagination.page,
          pageSize: pagination.pageSize,
          total: data?.total || 0,
          showTotal: (total) => `共 ${total} 条`,
          showSizeChanger: true,
          showQuickJumper: true,
          onChange: handlePageChange,
          onShowSizeChange: handlePageChange,
        }"
        row-key="id"
        class="table-modern"
        :row-selection="{
          type: 'radio',
          selectedRowKeys,
          onChange: onSelectChange,
        }"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-tag
              :color="
                record.status === 'active'
                  ? 'green'
                  : record.status === 'expired'
                    ? 'orange'
                    : record.status === 'terminated'
                      ? 'red'
                      : 'default'
              "
            >
              {{
                record.status === "draft"
                  ? "草稿"
                  : record.status === "active"
                    ? "生效"
                    : record.status === "expired"
                      ? "已过期"
                      : "已终止"
              }}
            </a-tag>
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
                @click="handleExport(record)"
                class="action-btn"
              >
                导出模板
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
      width="900px"
      :maskClosable="false"
      class="modal-modern"
      centered
      :destroyOnClose="true"
      :confirmLoading="submitting"
    >
      <ContractForm
        ref="formRef"
        v-model="formData"
        :suppliers="suppliers || []"
        :materials="materials || []"
      />
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { Modal } from "ant-design-vue";
import { toast } from "@utils/toast";
import {
  PlusOutlined,
  FileTextOutlined,
  DownloadOutlined,
} from "@ant-design/icons-vue";
import {
  useContractList,
  useCreateContract,
  useUpdateContract,
  useDeleteContract,
  useExportContractTemplate,
  type Contract,
} from "@hooks/useContracts";
import { useMaterialList, type Material } from "@hooks/useMaterials";
import { useSupplierList, type Supplier } from "@hooks/useSuppliers";
import { ContractForm } from "@scm/business-components";

const columns = [
  { title: "合同编号", dataIndex: "contractNo", key: "contractNo", width: 130 },
  { title: "合同标题", dataIndex: "title", key: "title", width: 200 },
  {
    title: "供应商",
    dataIndex: "supplierName",
    key: "supplierName",
    width: 150,
  },
  { title: "开始日期", dataIndex: "startDate", key: "startDate", width: 110 },
  { title: "结束日期", dataIndex: "endDate", key: "endDate", width: 110 },
  { title: "金额", dataIndex: "amount", key: "amount", width: 100 },
  { title: "状态", key: "status", width: 80 },
  { title: "操作", key: "action", width: 150, fixed: "right" },
];

const pagination = ref({ page: 1, pageSize: 10 });
const modalVisible = ref(false);
const modalTitle = ref("新建合同");
const formData = ref<Partial<Contract>>({});
const formRef = ref();
const materials = ref<Material[]>([]);
const suppliers = ref<Supplier[]>([]);
const submitting = ref(false);
const selectedRowKeys = ref<(string | number)[]>([]);
const selectedContract = ref<Contract | null>(null);

const { data, loading, execute: fetchList } = useContractList();
const { data: materialData, execute: fetchMaterials } = useMaterialList();
const { data: supplierData, execute: fetchSuppliers } = useSupplierList();
const { execute: createContract } = useCreateContract({
  onSuccess: () => {
    submitting.value = false;
    toast.success("创建成功", "合同信息已保存");
    modalVisible.value = false;
    fetchList({
      page: pagination.value.page,
      pageSize: pagination.value.pageSize,
    });
  },
  onError: (error) => {
    submitting.value = false;
    toast.error("创建失败", error.response?.data?.message || "请检查输入信息");
  },
});
const { execute: updateContract } = useUpdateContract({
  onSuccess: () => {
    submitting.value = false;
    toast.success("更新成功", "合同信息已更新");
    modalVisible.value = false;
    fetchList({
      page: pagination.value.page,
      pageSize: pagination.value.pageSize,
    });
  },
  onError: (error) => {
    submitting.value = false;
    toast.error("更新失败", error.response?.data?.message || "请检查输入信息");
  },
});
const { execute: deleteContract } = useDeleteContract({
  onSuccess: () => {
    toast.success("删除成功", "合同信息已删除");
    fetchList({
      page: pagination.value.page,
      pageSize: pagination.value.pageSize,
    });
  },
  onError: (error) => {
    toast.error("删除失败", error.response?.data?.message || "删除操作失败");
  },
});
const { execute: exportTemplate } = useExportContractTemplate({
  onError: (error) => {
    toast.error("导出失败", error.response?.data?.message || "导出操作失败");
  },
});

onMounted(() => {
  fetchList({
    page: pagination.value.page,
    pageSize: pagination.value.pageSize,
  });
  fetchMaterials({ page: 1, pageSize: 1000 }).then(() => {
    materials.value = materialData.value?.list || [];
  });
  fetchSuppliers({ page: 1, pageSize: 1000 }).then(() => {
    suppliers.value = supplierData.value?.list || [];
  });
});

const handlePageChange = (page: number, pageSize: number) => {
  pagination.value = { page, pageSize };
  fetchList({ page, pageSize });
};

const handleAdd = () => {
  modalTitle.value = "新建合同";
  formData.value = {};
  modalVisible.value = true;
};

const handleEdit = (record: Contract) => {
  modalTitle.value = "编辑合同";
  formData.value = { ...record };
  modalVisible.value = true;
};

const handleDelete = (record: Contract) => {
  Modal.confirm({
    title: "确认删除",
    content: `确定要删除合同 "${record.title}" 吗？此操作不可恢复。`,
    okText: "确认删除",
    cancelText: "取消",
    okType: "danger",
    onOk: () => {
      deleteContract(record.id);
    },
  });
};

const handleExport = async (record: Contract) => {
  try {
    const blob = await exportTemplate(record.id);
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `采购合同_${record.contractNo || "export"}.doc`;
    link.click();
    window.URL.revokeObjectURL(url);
    toast.success("导出成功", "合同模板已下载");
  } catch {
    // 错误已在 onError 中处理
  }
};

const handleSubmit = async () => {
  try {
    await formRef.value?.validate();
    submitting.value = true;
    const values = formRef.value?.getFieldsValue();
    if (formData.value.id) {
      await updateContract(formData.value.id, values);
    } else {
      await createContract(values);
    }
  } catch (error) {
    submitting.value = false;
  }
};

const handleCancel = () => {
  modalVisible.value = false;
  formData.value = {};
};

const onSelectChange = (keys: (string | number)[], rows: Contract[]) => {
  selectedRowKeys.value = keys;
  selectedContract.value = rows[0] || null;
};

const handleExportSelected = async () => {
  if (!selectedContract.value) {
    toast.warning("请选择合同", "请先在列表中选择要导出的合同");
    return;
  }
  await handleExport(selectedContract.value);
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
  padding: 0 4px;
  height: 24px;
  font-size: 13px;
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
