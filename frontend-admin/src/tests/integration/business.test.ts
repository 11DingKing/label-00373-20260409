import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { getMockData } from "@utils/mock";
import {
  useSupplierList,
  useCreateSupplier,
  useUpdateSupplier,
  useDeleteSupplier,
} from "@hooks/useSuppliers";
import {
  useMaterialCategoryList,
  useCreateMaterialCategory,
  useUpdateMaterialCategory,
  useDeleteMaterialCategory,
} from "@hooks/useMaterialCategories";
import {
  useMaterialList,
  useCreateMaterial,
  useUpdateMaterial,
  useDeleteMaterial,
} from "@hooks/useMaterials";
import {
  usePricingList,
  useCreatePricing,
  useUpdatePricing,
  useDeletePricing,
} from "@hooks/usePricing";
import {
  useContractList,
  useCreateContract,
  useUpdateContract,
  useDeleteContract,
  useExportContractTemplate,
} from "@hooks/useContracts";
import {
  setupMockWithAppProvider,
  cleanupMockEnvironment,
  setAuthToken,
} from "../helpers/setupMock";

describe("全业务集成测试", () => {
  beforeEach(() => {
    // 使用 AppProvider 组件初始化 mock 环境
    setupMockWithAppProvider({ mockDelay: 0 });
    // 设置 token 以通过认证
    setAuthToken("mock_token");
  });

  afterEach(() => {
    cleanupMockEnvironment();
  });

  describe("供应商管理", () => {
    it("应该能够新建、修改、删除供应商", async () => {
      // 新建供应商
      const { execute: createSupplier } = useCreateSupplier();
      const newSupplier = await createSupplier({
        name: "测试供应商",
        code: "SUP001",
        contact: "张三",
        phone: "13800138000",
        email: "test@example.com",
        address: "测试地址",
        status: "active",
      });

      expect(newSupplier).toBeDefined();
      expect(newSupplier.name).toBe("测试供应商");
      expect(newSupplier.id).toBeDefined();

      // 获取供应商列表
      const { execute: fetchList, data } = useSupplierList();
      await fetchList({ page: 1, pageSize: 10 });
      expect(data.value?.list.length).toBeGreaterThan(0);

      // 修改供应商
      const { execute: updateSupplier } = useUpdateSupplier();
      const updated = await updateSupplier(newSupplier.id, {
        ...newSupplier,
        name: "更新后的供应商",
      });
      expect(updated.name).toBe("更新后的供应商");

      // 删除供应商
      const { execute: deleteSupplier } = useDeleteSupplier();
      await deleteSupplier(newSupplier.id);

      // 验证删除
      const suppliers = getMockData("suppliers");
      expect(
        suppliers.find((s: any) => s.id === newSupplier.id),
      ).toBeUndefined();
    });
  });

  describe("物料品类管理", () => {
    it("应该能够新建、修改、删除物料品类", async () => {
      // 新建物料品类
      const { execute: createCategory } = useCreateMaterialCategory();
      const newCategory = await createCategory({
        name: "测试品类",
        code: "CAT001",
        parentId: null,
        description: "测试描述",
      });

      expect(newCategory).toBeDefined();
      expect(newCategory.name).toBe("测试品类");
      expect(newCategory.id).toBeDefined();

      // 获取品类列表
      const { execute: fetchList, data } = useMaterialCategoryList();
      await fetchList({ page: 1, pageSize: 10 });
      expect(data.value?.list.length).toBeGreaterThan(0);

      // 修改品类
      const { execute: updateCategory } = useUpdateMaterialCategory();
      const updated = await updateCategory(newCategory.id, {
        ...newCategory,
        name: "更新后的品类",
      });
      expect(updated.name).toBe("更新后的品类");

      // 删除品类
      const { execute: deleteCategory } = useDeleteMaterialCategory();
      await deleteCategory(newCategory.id);

      // 验证删除
      const categories = getMockData("materialCategories");
      expect(
        categories.find((c: any) => c.id === newCategory.id),
      ).toBeUndefined();
    });
  });

  describe("物料管理", () => {
    it("应该能够新建、修改、删除物料", async () => {
      // 先创建一个品类
      const { execute: createCategory } = useCreateMaterialCategory();
      const category = await createCategory({
        name: "测试品类",
        code: "CAT001",
        parentId: null,
        description: "测试描述",
      });

      // 新建物料
      const { execute: createMaterial } = useCreateMaterial();
      const newMaterial = await createMaterial({
        name: "测试物料",
        code: "MAT001",
        categoryId: category.id,
        unit: "个",
        specification: "规格1",
        description: "测试描述",
        status: "active",
      });

      expect(newMaterial).toBeDefined();
      expect(newMaterial.name).toBe("测试物料");
      expect(newMaterial.categoryName).toBe("测试品类");

      // 获取物料列表
      const { execute: fetchList, data } = useMaterialList();
      await fetchList({ page: 1, pageSize: 10 });
      expect(data.value?.list.length).toBeGreaterThan(0);

      // 修改物料
      const { execute: updateMaterial } = useUpdateMaterial();
      const updated = await updateMaterial(newMaterial.id, {
        ...newMaterial,
        name: "更新后的物料",
      });
      expect(updated.name).toBe("更新后的物料");

      // 删除物料
      const { execute: deleteMaterial } = useDeleteMaterial();
      await deleteMaterial(newMaterial.id);

      // 验证删除
      const materials = getMockData("materials");
      expect(
        materials.find((m: any) => m.id === newMaterial.id),
      ).toBeUndefined();
    });
  });

  describe("定价管理", () => {
    it("应该能够新建、修改、删除定价", async () => {
      // 先创建供应商和物料
      const { execute: createSupplier } = useCreateSupplier();
      const supplier = await createSupplier({
        name: "测试供应商",
        code: "SUP001",
        contact: "张三",
        phone: "13800138000",
        email: "test@example.com",
        address: "测试地址",
        status: "active",
      });

      const { execute: createCategory } = useCreateMaterialCategory();
      const category = await createCategory({
        name: "测试品类",
        code: "CAT001",
        parentId: null,
        description: "测试描述",
      });

      const { execute: createMaterial } = useCreateMaterial();
      const material = await createMaterial({
        name: "测试物料",
        code: "MAT001",
        categoryId: category.id,
        unit: "个",
        specification: "规格1",
        description: "测试描述",
        status: "active",
      });

      // 新建定价
      const { execute: createPricing } = useCreatePricing();
      const newPricing = await createPricing({
        materialId: material.id,
        supplierId: supplier.id,
        price: 100.5,
        currency: "CNY",
        effectiveDate: "2024-01-01",
        expiryDate: null,
        status: "active",
      });

      expect(newPricing).toBeDefined();
      expect(newPricing.price).toBe(100.5);
      expect(newPricing.materialName).toBe("测试物料");
      expect(newPricing.supplierName).toBe("测试供应商");

      // 获取定价列表
      const { execute: fetchList, data } = usePricingList();
      await fetchList({ page: 1, pageSize: 10 });
      expect(data.value?.list.length).toBeGreaterThan(0);

      // 修改定价
      const { execute: updatePricing } = useUpdatePricing();
      const updated = await updatePricing(newPricing.id, {
        ...newPricing,
        price: 150.0,
      });
      expect(updated.price).toBe(150.0);

      // 删除定价
      const { execute: deletePricing } = useDeletePricing();
      await deletePricing(newPricing.id);

      // 验证删除
      const pricings = getMockData("pricing");
      expect(pricings.find((p: any) => p.id === newPricing.id)).toBeUndefined();
    });
  });

  describe("合同管理", () => {
    it("应该能够新建、修改、删除合同，并导出合同模板", async () => {
      // 先创建供应商和物料
      const { execute: createSupplier } = useCreateSupplier();
      const supplier = await createSupplier({
        name: "测试供应商",
        code: "SUP001",
        contact: "张三",
        phone: "13800138000",
        email: "test@example.com",
        address: "测试地址",
        status: "active",
      });

      const { execute: createCategory } = useCreateMaterialCategory();
      const category = await createCategory({
        name: "测试品类",
        code: "CAT001",
        parentId: null,
        description: "测试描述",
      });

      const { execute: createMaterial } = useCreateMaterial();
      const material = await createMaterial({
        name: "测试物料",
        code: "MAT001",
        categoryId: category.id,
        unit: "个",
        specification: "规格1",
        description: "测试描述",
        status: "active",
      });

      // 新建合同
      const { execute: createContract } = useCreateContract();
      const newContract = await createContract({
        contractNo: "CONTRACT001",
        title: "测试合同",
        supplierId: supplier.id,
        startDate: "2024-01-01",
        endDate: "2024-12-31",
        currency: "CNY",
        status: "draft",
        items: [
          {
            id: "",
            materialId: material.id,
            materialName: material.name,
            quantity: 100,
            unit: material.unit,
            unitPrice: 10.0,
            totalPrice: 1000.0,
          },
        ],
        amount: 1000.0,
      });

      expect(newContract).toBeDefined();
      expect(newContract.contractNo).toBe("CONTRACT001");
      expect(newContract.supplierName).toBe("测试供应商");

      // 获取合同列表
      const { execute: fetchList, data } = useContractList();
      await fetchList({ page: 1, pageSize: 10 });
      expect(data.value?.list.length).toBeGreaterThan(0);

      // 修改合同
      const { execute: updateContract } = useUpdateContract();
      const updated = await updateContract(newContract.id, {
        ...newContract,
        title: "更新后的合同",
      });
      expect(updated.title).toBe("更新后的合同");

      // 导出合同模板
      const { execute: exportTemplate } = useExportContractTemplate();
      const blob = await exportTemplate(newContract.id);
      expect(blob).toBeInstanceOf(Blob);

      // 删除合同
      const { execute: deleteContract } = useDeleteContract();
      await deleteContract(newContract.id);

      // 验证删除
      const contracts = getMockData("contracts");
      expect(
        contracts.find((c: any) => c.id === newContract.id),
      ).toBeUndefined();
    });
  });
});
