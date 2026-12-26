---
title: Organizing Project Directories in the Age of AI
date: 2026-12-26 15:00:00
description: A guide to naming files, defining modules, and organizing code and configuration in scientific computing projects, mixed-language repositories, websites, and extensions.
categories:
  - 工程笔记
tags:
  - 编程
  - 项目管理
draft: false
---

## 引子

在传统古法编程的手工编程时代，项目目录构建和代码风格主要依赖开发者的经验和团队约定。随着 AI 辅助编程工具的普及，项目目录结构的约定和文档化变得更加重要。
AI具有非常强大的代码生成能力和超越人类的代码驾驭能力，即使将所有的代码平铺开来以糟糕的命名进行混淆，AI仍然能够很好地驾驭。

但是人类无法监控这样的代码，这样的代码也是非常不优美的。在Vibe coding 的时代，人类可能需要画更多时间描述自己的需求，做好约定工作和项目文档编写。

因此我写下这篇博客，希望能够帮助人类更好地组织项目目录结构，方便AI和人类协作。

---

## 常用目录名速查

目录名通常反映代码的职责、文件的来源或数据所处的处理阶段。下表按用途归类，具体路径以项目文档、构建配置和框架约定为准。小型项目只需采用实际用到的目录。

| 目录分类                          | 常见名称                                          |
| --------------------------------- | ------------------------------------------------- |
| [源码与模块](#源码与模块)         | `src` `app` `core` `lib` `packages` `apps`        |
| [开发工具](#命令与开发工具)       | `bin` `cli` `scripts` `tools` `plugins`           |
| [原生代码与依赖](#原生代码与依赖) | `include` `bindings` `mex` `kernels` `vendor`     |
| [构建与发布](#构建与发布)         | `build` `target` `out` `dist` `artifacts`         |
| [网站与界面](#网站与界面)         | `pages` `layouts` `components` `assets` `public`  |
| [服务端与数据库](#服务端与数据库) | `api` `routes` `services` `models` `migrations`   |
| [科学计算与数据](#科学计算与数据) | `data` `inputs` `experiments` `notebooks`         |
| [运行与输出](#运行输出与临时文件) | `runs` `work` `outputs` `results` `tmp`           |
| [测试与文档](#测试与文档)         | `tests` `fixtures` `benchmarks` `docs` `examples` |
| [配置与部署](#配置部署与隐藏目录) | `config` `deploy` `infra` `k8s` `.git`            |

### 源码与模块

| 目录        | 英文含义与常见用途                                                                    |
| ----------- | ------------------------------------------------------------------------------------- |
| `src/`      | *source*<br>项目自行维护的源码，如 `beam/psf.py`。                                    |
| `app/`      | *application*<br>应用入口、初始化逻辑和各功能模块。部分 Web 框架还用它定义路由。      |
| `core/`     | *core*<br>核心模型与算法，如波前对象和传播规则。                                      |
| `lib/`      | *library*<br>可复用的源码库，也可能是编译好的静态库或动态库。                         |
| `common/`   | *common*<br>多个模块共同遵守的类型、常量和基础约定。                                  |
| `shared/`   | *shared*<br>多个应用或功能共用的代码，如网站与插件共用的图像分析模块。                |
| `utils/`    | *utilities*<br>不依赖具体业务的辅助函数，如路径处理或数值格式转换。                   |
| `internal/` | *internal*<br>仅供项目内部调用的实现。Go 对这类目录有明确的导入限制。                 |
| `modules/`  | *modules*<br>按功能划分的模块，如 `optics/` 和 `io/`。                                |
| `packages/` | *packages*<br>同一仓库内分别声明依赖、接口和测试的软件包。                            |
| `apps/`     | *applications*<br>同一仓库内可分别运行或部署的应用，如 `web/`、`api/`、`extension/`。 |

`core/`、`common/`、`shared/` 和 `utils/` 的范围可能重叠。小项目可按实际职责直接命名为 `sampling/`、`geometry/` 等。多包仓库中，`apps/` 通常存放可运行的应用，`packages/` 存放供应用依赖的包。



### 命令与开发工具

| 目录          | 英文含义与常见用途                                                                 |
| ------------- | ---------------------------------------------------------------------------------- |
| `bin/`        | *binaries*<br>可直接执行的程序、命令行启动脚本。                                   |
| `cmd/`        | *commands*<br>各命令的源码入口，常见于 Go 项目，各子目录通常对应一个命令。         |
| `cli/`        | *command-line interface*<br>命令行参数解析、子命令注册、终端输出格式。             |
| `scripts/`    | *scripts*<br>针对当前仓库的批处理脚本，如数据转换、构建和发布脚本。                |
| `tools/`      | *tools*<br>可独立使用的开发工具，如标定文件检查器、代码生成器。                    |
| `tasks/`      | *tasks*<br>任务执行器加载的构建、打包和检查任务。                                  |
| `hooks/`      | *hooks*<br>在特定事件触发的函数或脚本，如提交前检查。React 项目常用于自定义 Hook。 |
| `plugins/`    | *plugins*<br>由宿主加载的插件，如新的图像格式读取器。                              |
| `extensions/` | *extensions*<br>对宿主程序或框架的功能扩展，如编辑器扩展和语言支持。               |

同一工具可以同时涉及多个目录。例如，`cli/` 解析参数，`src/` 执行计算，`bin/` 保存生成的可执行程序。`scripts/` 常用于串联这些工具。



### 原生代码与依赖

| 目录            | 英文含义与常见用途                                                                |
| --------------- | --------------------------------------------------------------------------------- |
| `include/`      | *include files*<br>C、C++ 头文件，如 `profile.h`。                                |
| `native/`       | *native code*<br>由本地编译器构建的 C、C++ 或 Rust 实现。                         |
| `bindings/`     | *language bindings*<br>供其他语言调用的接口，常按 `python/`、`matlab/` 分目录。   |
| `mex/`          | *MATLAB executable*<br>MATLAB MEX 入口源码或编译模块，建议区分两者的存放位置。    |
| `kernels/`      | *compute kernels*<br>数值计算内核，如逐像素卷积和 GPU 归约函数。                  |
| `cuda/`         | *CUDA*<br>面向 NVIDIA GPU 的 `.cu` 源文件和 `.cuh` 头文件。                       |
| `vendor/`       | *vendored dependencies*<br>随仓库保存的第三方依赖副本，通常一并保留许可证。       |
| `third_party/`  | *third-party code*<br>外部库、上游版本说明及本地补丁。也常写作 `third-party/`。   |
| `node_modules/` | *Node.js modules*<br>npm 等包管理器安装的依赖，通常可借助锁文件重建。             |
| `.venv/`        | *virtual environment*<br>项目本地的 Python 虚拟环境，包括解释器入口和已安装的包。 |

`vendor/` 中的内容可能经过固定版本或打补丁处理，应按项目策略保留。`node_modules/` 和 `.venv/` 通常由安装命令生成，Git 跟踪依赖声明与锁文件。



### 构建与发布

| 目录         | 英文含义与常见用途                                                                          |
| ------------ | ------------------------------------------------------------------------------------------- |
| `build/`     | *build directory*<br>编译器生成的目标文件、生成的头文件、构建工具缓存，也可能包含最终程序。 |
| `obj/`       | *object files*<br>编译生成的 `.o`、`.obj` 等目标文件及中间元数据。                          |
| `generated/` | *generated files*<br>由接口定义、模板或代码生成器产生的源码。修改时优先更新生成依据。       |
| `target/`    | *build target*<br>Maven 或 Cargo 默认使用的构建输出目录。                                   |
| `out/`       | *output*<br>工具指定的通用输出目录，如 TypeScript 编译后的 JavaScript。                     |
| `dist/`      | *distribution*<br>供分发或部署的软件，如 Python 的 `.whl` 包、静态网站和浏览器扩展。        |
| `artifacts/` | *build artifacts*<br>持续集成任务需要保留或传给后续任务的安装包、测试报告、调试符号。       |
| `releases/`  | *releases*<br>按版本归档的发行包、更新说明和校验值。                                        |
| `cmake/`     | *CMake modules*<br>手写的 `.cmake` 模块、工具链配置和依赖查找脚本。                         |

`cmake/` 通常随源码提交，`build/` 一般可以重建。`dist/` 与 `outputs/` 的典型区别在于交付对象。前者可以是光斑分析程序的安装包，后者可以是该程序计算得到的光强曲线。



### 网站与界面

| 目录          | 英文含义与常见用途                                                             |
| ------------- | ------------------------------------------------------------------------------ |
| `pages/`      | *pages*<br>按页面组织的入口文件，部分框架根据文件路径生成网址。                |
| `views/`      | *views*<br>页面视图或服务端处理请求的视图函数，取决于框架。                    |
| `layouts/`    | *layouts*<br>多个页面共享的页头、侧栏、正文容器和页脚。                        |
| `components/` | *components*<br>可复用的界面组件，如搜索框、图表和参数面板。                   |
| `templates/`  | *templates*<br>由模板引擎填充数据的 HTML、邮件或文档模板。                     |
| `styles/`     | *stylesheets*<br>全局 CSS、主题变量和组件样式。                                |
| `assets/`     | *assets*<br>源码引用的图像、图标、字体等，常由构建工具处理。                   |
| `public/`     | *public files*<br>可公开访问的资源。Vite、Astro 等通常按原路径复制其中的文件。 |
| `static/`     | *static files*<br>由服务器或框架直接提供的静态文件，如 Flask 的 `static/`。    |
| `locales/`    | *locales*<br>按语言或地区划分的翻译资源，如 `zh-CN.json`。                     |
| `store/`      | *state store*<br>前端共享状态和更新逻辑，如当前选中的图像、分析参数。          |

需要构建工具优化或改名的图片通常由源码导入。要求网址固定的 `robots.txt` 可以放入 `public/`。任何会被原样发布的目录都应排除密钥与私有配置。



### 服务端与数据库

| 目录            | 英文含义与常见用途                                                              |
| --------------- | ------------------------------------------------------------------------------- |
| `api/`          | *application programming interface*<br>对外接口的定义、版本目录或请求处理代码。 |
| `routes/`       | *routes*<br>网址、HTTP 方法与处理函数之间的映射。                               |
| `controllers/`  | *controllers*<br>解析请求、调用应用服务、构造响应的代码。                       |
| `services/`     | *services*<br>业务操作及流程，如提交重建任务或生成实验报告。                    |
| `models/`       | *models*<br>领域对象或数据库实体。机器学习项目也常用它保存模型结构或权重。      |
| `repositories/` | *repositories*<br>对数据库或其他存储系统的查询与写入操作。                      |
| `middleware/`   | *middleware*<br>请求处理链上的鉴权、日志、异常处理等通用逻辑。                  |
| `db/`           | *database*<br>数据库结构、初始化脚本和数据库工具。                              |
| `migrations/`   | *migrations*<br>按版本顺序执行的数据库结构或数据变更脚本。                      |
| `seeds/`        | *seed data*<br>初始化数据库所需的基础记录或开发演示数据。                       |
| `schemas/`      | *schemas*<br>数据结构与校验规则，如 JSON Schema、XML 的 XSD 或 API 请求模型。   |

`migrations/` 记录现有数据库如何演进，`seeds/` 记录空数据库需要的初始内容。已在共享环境中执行的迁移通常通过新增迁移修订。



### 科学计算与数据

| 目录                              | 英文含义与常见用途                                                          |
| --------------------------------- | --------------------------------------------------------------------------- |
| `data/`                           | *data*<br>项目使用的数据集。数据较多时可按来源或处理阶段细分。              |
| `data/raw/`                       | *raw data*<br>相机原帧、仪器原始导出文件，通常保留只读副本。                |
| <code>data/<wbr>external/</code>  | *external data*<br>外部数据库、厂商提供的光谱响应曲线和参考数据。           |
| <code>data/<wbr>interim/</code>   | *intermediate data*<br>扣除暗场、配准等处理阶段产生的中间数据集。           |
| <code>data/<wbr>processed/</code> | *processed data*<br>已完成预处理，可直接用于拟合、分析或训练的数据集。      |
| `inputs/`                         | *inputs*<br>某次任务需要的输入，如孔径掩模、光源光谱和初始波前。            |
| `calibration/`                    | *calibration*<br>标定参数、暗场与平场参考帧、标定脚本和设备版本记录。       |
| `experiments/`                    | *experiments*<br>按实验目的组织的入口脚本、参数集合和复现说明。             |
| `notebooks/`                      | *notebooks*<br>Jupyter Notebook、MATLAB 实时脚本等交互式分析文件。          |
| `pipelines/`                      | *pipelines*<br>串联数据读取、校正、拟合、统计和导出步骤的流程定义。         |
| `checkpoints/`                    | *checkpoints*<br>可供长时间迭代恢复的状态，如优化器参数、迭代步数和中间场。 |

`data/` 可以覆盖整个项目的数据集，`inputs/` 则常对应某一次任务的输入。数据量较大时，输入清单可以引用已有的数据文件，避免每次执行都复制整套原始数据。



### 运行、输出与临时文件

| 目录       | 英文含义与常见用途                                                              |
| ---------- | ------------------------------------------------------------------------------- |
| `runs/`    | *runs*<br>每次执行的独立目录，保存实际参数、代码版本、日志和结果。              |
| `work/`    | *work area*<br>流程使用的工作区，常存放分块数组、临时掩模和可供恢复的任务状态。 |
| `outputs/` | *outputs*<br>程序直接写出的数据，如 `profile.csv`、`psf.h5` 和光强图。          |
| `results/` | *results*<br>用于比较、汇总或报告的结果，如不同孔径的拟合误差统计。             |
| `logs/`    | *logs*<br>运行日志、警告、报错堆栈和耗时记录。                                  |
| `tmp/`     | *temporary files*<br>单次任务结束后即可清理的临时文件。                         |
| `.cache/`  | *cache*<br>可重新生成、供后续运行复用的内容，如预计算的基函数。                 |
| `scratch/` | *scratch space*<br>试算文件、一次性诊断脚本或计算集群上的临时工作数据。         |
| `exports/` | *exports*<br>面向其他软件或用户导出的交换文件，如 CSV、MAT、FITS。              |
| `reports/` | *reports*<br>分析报告、测试报告及其附属文件。                                   |
| `figures/` | *figures*<br>论文或报告采用的插图，常见于 `reports/` 下的同名子目录。           |

`outputs/` 和 `results/` 在许多项目中可以互换。两者并存时，可约定单次执行写入 `outputs/<run_id>/`，跨次汇总写入 `results/`。`work/` 的保留周期由任务恢复机制决定，清理前应确认其中没有唯一的断点文件。进程的当前工作目录由启动方式决定，可以是任意路径。



### 测试与文档

| 目录                                 | 英文含义与常见用途                                                                |
| ------------------------------------ | --------------------------------------------------------------------------------- |
| `tests/`                             | *tests*<br>自动化测试的总目录，也常写作 `test/`。                                 |
| `tests/unit/`                        | *unit tests*<br>单个函数或模块的测试，如检查 PSF 归一化。                         |
| <code>tests/<wbr>integration/</code> | *integration tests*<br>多个模块协作的测试，如 MATLAB 写入 HDF5 后由 Python 读取。 |
| `tests/e2e/`                         | *end-to-end tests*<br>覆盖完整操作流程的测试，如从上传图像到下载曲线。            |
| `fixtures/`                          | *test fixtures*<br>测试使用的固定输入、环境准备代码或参考结果。                   |
| `mocks/`                             | *mock objects*<br>模拟相机、网络服务或数据库的测试替身。                          |
| `benchmarks/`                        | *benchmarks*<br>可重复执行的性能测量脚本及基准数据。                              |
| `coverage/`                          | *test coverage*<br>测试工具生成的覆盖率数据与可视化报告。                         |
| `docs/`                              | *documentation*<br>使用手册、接口说明、设计文档和文档站点源码。                   |
| `examples/`                          | *examples*<br>可独立运行的调用示例，展示单项功能的用法。                          |
| `demos/`                             | *demonstrations*<br>用于展示完整效果的样例应用或演示工程。                        |

`fixtures/` 中的小型参考输入通常随测试提交，`coverage/` 中的报告通常可重新生成。`examples/` 与 `demos/` 没有强制分工，小项目保留其中一个即可。



### 配置、部署与隐藏目录

| 目录                                 | 英文含义与常见用途                                                                                    |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| `config/`                            | *configuration*<br>应用默认值、设备配置和本地参数模板，也常写作 `configs/`。                          |
| `env/`                               | *environment*<br>按开发、测试、生产环境划分的配置，也可能是本地 Python 环境。                         |
| `deploy/`                            | *deployment*<br>部署清单、发布脚本和不同环境的部署参数。                                              |
| `infra/`                             | *infrastructure*<br>用代码定义的网络、计算实例、存储和权限资源。                                      |
| `docker/`                            | *Docker*<br>不同镜像的 Dockerfile、容器入口脚本及配套配置。                                           |
| `k8s/`                               | *Kubernetes*<br>集群部署所需的 Deployment、Service 等资源清单。                                       |
| `ci/`                                | *continuous integration*<br>持续集成平台调用的测试、打包和校验脚本。                                  |
| <code>.github/<wbr>workflows/</code> | *GitHub Actions workflows*<br>GitHub 自动识别的工作流 YAML 文件。                                     |
| `.vscode/`                           | *Visual Studio Code*<br>项目级编辑器设置、调试配置和任务定义。                                        |
| `.git/`                              | *Git metadata*<br>由 Git 管理的对象、引用、索引等内部数据。部分工作树中 `.git` 是指向实际目录的文件。 |

点号开头在类 Unix 系统中通常表示默认隐藏。`.github/workflows/` 需要随仓库提交，`.venv/` 与 `.cache/` 通常由本地工具生成。Git 是否跟踪文件取决于仓库状态和忽略规则。具体配置路径见[配置文件管理](#配置文件管理)。



## 模块划分与命名原则

模块划分决定一项修改会影响哪些代码。文件名和目录名则帮助维护者在打开文件之前判断修改位置。具体项目的目录树见[案例索引](#directory-index)。

### 按职责与变化原因划分模块

以圆孔衍射仿真为例，程序依次生成孔径、计算点扩散函数（PSF）、绘制光强分布。这三个步骤可以先写成同一文件里的三个函数。划分模块时，还需要考虑每一步依赖哪些信息，以及这些信息在什么条件下会变化。

| 变更                           | 负责模块      | 对外提供的结果         |
| ------------------------------ | ------------- | ---------------------- |
| 圆孔改为环形孔径，调整边缘采样 | `pupil.py`    | 指定网格上的瞳面复振幅 |
| 修改 FFT 归一化或焦面坐标计算  | `psf.py`      | 焦面光强及对应坐标     |
| 切换线性与对数色标             | `plot_psf.py` | 图像或图表对象         |

**高内聚**指共同完成一项职责、经常一起修改的代码集中在同一模块。圆孔和环形孔径共用坐标网格、半径定义和边缘采样规则，适合放在 `pupil.py` 中。

**低耦合**指模块之间只依赖必要的接口。绘图函数接收光强与坐标，无需读取孔径参数。更换色标时也不应改变用于数值分析的原始光强。

**信息隐藏**指将可能变化的实现细节限制在模块内部。孔径边缘的子像素采样从 4×4 调整为 8×8，只要输出网格、单位和复振幅约定保持一致，PSF 计算代码就无需修改。这个划分依据来自 [Parnas 对模块分解标准的讨论](https://doi.org/10.1145/361598.361623)。

### 从函数到文件和子包

在 Python 中，一个 `.py` 文件通常对应一个模块，包含 `__init__.py` 的目录可以组织成[普通包](https://docs.python.org/3/tutorial/modules.html#packages)。函数、模块和包分别适用于不同范围的代码组织。

- **函数**封装一个明确的操作。只运行一次的仿真可以在同一脚本中定义 `make_pupil()`、`compute_psf()` 和 `plot_psf()`。
- **模块**组织一组相关操作。多个实验复用孔径生成逻辑时，可将圆孔、环形孔径及共用的网格函数移入 `pupil.py`。仅在单个实验使用的绘图函数仍可留在实验脚本中。
- **子包**组织一组可以独立维护的模块。孔径模型扩展到解析几何、边缘采样和实测掩模导入时，可将 `pupil.py` 拆为 `pupil/geometry.py`、`pupil/sampling.py` 和 `pupil/masks.py`。

拆分子包时可以保留原有的公开入口。例如，在 `beam/pupil/__init__.py` 中重新导出孔径函数。

```python
from .geometry import annular_pupil, circular_pupil

__all__ = ["annular_pupil", "circular_pupil"]
```

实验脚本仍可使用 `from beam.pupil import circular_pupil`。导入语句将函数绑定到包的命名空间，`__all__` 指定星号导入时公开的名称。目录层数取决于职责和复用范围，文件数量与代码行数只能作为辅助判断。

### 文件名与模块名

文件名应说明对象、算法或任务。模块名通常使用名词或领域术语，可执行脚本常用动词加对象。目录已经表达的上下文可以省略，例如 `experiments/compare_pupils/run.py` 的完整路径已经说明实验目的。

| 对象              | 命名示例                             | 约定                               |
| ----------------- | ------------------------------------ | ---------------------------------- |
| Python 包         | `beam/`、`propagation/`              | 简短、全小写，尽量少用下划线       |
| Python 模块       | `pupil.py`、`phase_unwrap.py`        | 全小写，必要时用下划线分词         |
| Python 内部模块   | `_sampling.py`                       | 前导下划线表示内部使用，不限制访问 |
| 脚本与测试        | `convert_frames.py`、`test_psf.py`   | 脚本说明操作，测试名对应被测模块   |
| MATLAB 主函数文件 | `computePsf.m`                       | 文件名与主函数名 `computePsf` 一致 |
| C 头文件与源文件  | `profile.h`、`profile.c`             | 同名便于定位接口声明与实现         |
| 网页组件          | `popup/index.html`、`popup/popup.ts` | 目录表示功能，扩展名区分文件用途   |

[PEP 8 的包名与模块名规范](https://peps.python.org/pep-0008/#package-and-module-names)及[公开接口约定](https://peps.python.org/pep-0008/#public-and-internal-interfaces)适用于 Python。其他语言和框架遵循各自的加载规则与项目惯例。

`psf_new.py`、`psf_final.py` 只表明了相对时间。若两份代码采用不同的传播近似，可以分别命名为 `fresnel.py` 和 `fraunhofer.py`。若差异仅在输入参数，保留同一实现并分开保存参数文件。若属于同一实现的历史修订，交由 Git 记录。

<span id="directory-index"></span>

## 案例索引

| 场景                                      | 条目索引                                                                                                                                                                                                |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [通用结构](#通用结构)                     | [词频统计](#词频统计) · [CMake](#cmake) · [光场传播](#光场传播)                                                                                                                                         |
| [科学计算](#科学计算)                     | [POPPY](#poppy) · [SciPy](#scipy) · [scikit-image](#scikit-image) · [Optics Toolbox](#optics-toolbox) · [Cookiecutter Data Science](#cookiecutter-data-science) · [环形孔径参数扫描](#环形孔径参数扫描) |
| [跨语言开发](#跨语言开发)                 | [相机标定](#相机标定) · [NLopt](#nlopt) · [ASTRA Toolbox](#astra-toolbox) · [Beam Profile](#beam-profile)                                                                                               |
| [网站与前端](#网站与前端)                 | [Vite](#vite) · [Astro](#astro) · [Flask](#flask) · [Vue](#vue)                                                                                                                                         |
| [浏览器与编辑器插件](#浏览器与编辑器插件) | [Focus Mode](#focus-mode) · [Dark Reader](#dark-reader) · [网页光强分析](#网页光强分析) · [Hello World](#hello-world)                                                                                   |
| [配置文件管理](#配置文件管理)             | [JSON](#json) · [TOML](#toml) · [YAML](#yaml) · [XML](#xml) · [Beam Lab](#beam-lab) · [Git](#git)                                                                                                       |

目录树中的 `#` 表示用途说明，`src/pages/` 表示合并显示的连续目录。开源项目仅列出与当前主题相关的文件。自拟项目在简介中标明为模板。构建产物在树中单独标注。

## 通用结构

### 词频统计

这个 Python 项目模板读取一份英文文本，统计每个单词出现的次数，并在终端按词频从高到低显示结果。

```text
word-count/
├── README.md           # 使用方法和示例输出
├── main.py             # 读取文件、调用统计函数、显示结果
├── word_count.py       # 切分单词、统一大小写、统计次数
├── examples/
│   └── sample.txt      # 示例文本
└── tests/
    └── test_word_count.py  # 验证大小写、标点和空文本的处理
```

**结构优势**：入口与统计逻辑分开，两个 Python 文件放在根目录即可。增加 CSV 导出时只需修改 `main.py`。改变单词的切分规则时，修改 `word_count.py` 和对应测试。

**模块边界**：`main.py` 负责读写，`word_count.py` 中的 `count_words(text)` 接收字符串并返回词频表。测试可直接传入 `"Blue sky, blue sea."`，验证 `blue` 出现 2 次、`sky` 和 `sea` 各出现 1 次，无需创建临时文件。

### CMake

CMake 是跨平台构建工具，可根据项目中的 `CMakeLists.txt` 生成构建系统。官方教程的 `Step3` 用一个求平方根的程序演示主程序如何链接数学函数库。

```text
Step3/
├── CMakeLists.txt           # 构建主程序，纳入子目录
├── TutorialConfig.h.in      # 配置阶段使用的头文件模板
├── tutorial.cxx             # 可执行程序入口
└── MathFunctions/
    ├── CMakeLists.txt       # 定义库及可选实现
    ├── MathFunctions.h      # 主程序引用的接口
    ├── MathFunctions.cxx    # 选择平方根实现
    ├── mysqrt.h             # 自定义实现的声明
    └── mysqrt.cxx           # 自定义实现的定义
```

**结构优势**：每个构建目标在所属目录声明源文件和依赖。顶层描述主程序与库的关系，子目录处理库内部的编译选项。替换数学函数实现时，主程序仍通过同一头文件调用。

**构建规则**：顶层用 `add_subdirectory(MathFunctions)` 纳入子目录。启用 `USE_MYMATH` 时，子目录将 `mysqrt.cxx` 编成独立的静态库 `SqrtLibrary`。`TutorialConfig.h.in` 是模板，生成的 `TutorialConfig.h` 属于构建目录。该版本是教学练习，部分配置留有待填项。

### 光场传播

这个项目模板用于计算标量光场的 Fresnel 和 Fraunhofer 衍射。开发过程中，AI 辅助编程工具还会生成数据转换脚本、单帧诊断程序和回归测试，三类文件的保留周期各不相同。

```text
optics/
├── README.md                # 正式入口、运行命令、预期输出
├── AGENTS.md                # 目录约定与验证命令
├── src/beam/propagation/
│   ├── fresnel.py           # Fresnel 传播
│   └── fraunhofer.py        # Fraunhofer 近似
├── scripts/
│   └── convert_frames.py    # 可重复执行的数据转换
├── tests/
│   └── test_propagation.py  # 两种传播模型的基准算例
└── scratch/                 # 一次性诊断，默认不跟踪
```

**结构优势**：正式算法、重复使用的命令和一次性排查脚本各有归属。文件名记录物理模型或任务，实现的历史版本可由 Git 追溯。目录规则可以同时供维护者和支持 `AGENTS.md` 的编码工具使用。

**新增文件的判定规则**

| 变更                                   | 文件归属                                      |
| -------------------------------------- | --------------------------------------------- |
| 修正 FFT 归一化                        | 修改原实现并补数值测试，避免 `fft_fixed.py`   |
| 增加另一种物理近似                     | 按模型命名，记录各自适用条件                  |
| 同一算法换一组输入                     | 增加参数文件，复用已有入口                    |
| 排查单帧异常                           | 临时脚本放入 `scratch/`，稳定复现后提取为测试 |
| 清理 `main.py`、`run.py`、`run_all.py` | 查找调用方，核对输入输出，再合并重复入口      |

对外使用的旧入口应保留兼容期或提供迁移说明。仅本地存在的原始数据和实验记录应独立归档，避免混入临时目录。



## 科学计算

### POPPY

POPPY 是用于物理光学传播仿真的 Python 库。它以波前和光学元件描述光学系统，可计算光束经过孔径、透镜和像差面后的场分布及成像系统的点扩散函数。

```text
poppy/
├── poppy_core.py             # 波前、光学系统等基础对象
├── optics.py                 # 圆孔、六边形孔径等光学元件
├── fresnel.py                # Fresnel 波前和传播
├── zernike.py                # 编号、基函数和波前分解
├── wfe.py                    # 用像差模型描述波前误差
├── matrixDFT.py              # 矩阵形式的离散傅里叶变换
├── accel_math.py             # 数值运算与加速
└── tests/
    ├── test_fresnel.py
    ├── test_zernike.py
    └── test_wfe.py
```

**结构优势**：同一层按物理对象和数值方法命名，光学元件、传播、像差与数值运算均可独立定位。`tests/` 中的文件名对应被测模块。十几个职责明确的模块可以保留在同一层。

**职责划分**：`zernike.py` 的 `noll_indices(4)` 返回 $(n,m)=(2,0)$，对应离焦项。`wfe.py` 的 `ZernikeWFE.get_opd` 在瞳面上按系数叠加基函数，系数以米表示光程差。仪器若输出以波长为单位的系数，换算应在仪器数据导入处完成。

### SciPy

SciPy 是基于 NumPy 的科学计算库，提供数值积分、优化、信号处理和傅里叶变换等功能。其 `scipy.fft` 子包为不同维度的变换提供统一接口，并支持切换计算后端。

```text
scipy/fft/
├── __init__.py               # 导出 fft2、fftn、fftshift 等
├── _basic.py                 # 函数签名、文档和分派入口
├── _backend.py               # 选择由哪个后端处理调用
├── _basic_backend.py         # 默认后端的基本变换
├── _pocketfft/
│   ├── basic.py              # 准备数组、变换轴和归一化参数
│   └── pypocketfft.cxx       # C++ 扩展接口
└── tests/
    ├── test_basic.py         # 变换结果和归一化
    └── test_backend.py       # 后端分派行为
```

**结构优势**：调用者依赖稳定的 `scipy.fft` 接口，后端可以独立替换。一个多维变换实现可支持多个公开函数，源码文件数量与函数数量相互独立。

**调用路径**：`__init__.py` 导出 `fft2`。`_basic.py` 定义默认变换轴 `(-2, -1)`，默认后端的 `fft2` 将这两个轴交给 `fftn`。常规 NumPy 复数数组在默认配置下经 `_pocketfft/basic.py` 调用编译扩展。变换数值与归一化由 `test_basic.py` 验证，后端选择由 `test_backend.py` 验证。

### scikit-image

scikit-image 是以 NumPy 数组为主要输入的 Python 图像处理库。其 `restoration` 模块中的 `unwrap_phase` 用于消除相位折叠造成的整周跳变，支持一维、二维和三维数据。

```text
skimage/restoration/
├── unwrap.py                # unwrap_phase 的统一入口
├── _unwrap_1d.pyx           # 一维实现
├── _unwrap_2d.pyx           # 二维 Cython 接口
├── unwrap_2d_ljmu.h         # 二维 C 函数声明
├── unwrap_2d_ljmu.c         # 二维算法
├── _unwrap_3d.pyx           # 三维 Cython 接口
├── unwrap_3d_ljmu.c         # 三维算法
├── meson.build              # 扩展模块与 C 源文件的对应关系
└── tests/test_unwrap.py     # 不同维度的相位解包测试
```

**结构优势**：一个功能涉及的 Python、Cython、C 和构建描述保留在同一目录。开发者可按 `unwrap` 和维度定位相邻文件，修改一个二维算法时无需在多个语言目录之间切换。

**适用范围**：`unwrap_phase` 按输入数组维度分派。二维路径由 `_unwrap_2d.pyx` 引入头文件并调用 `unwrap2D`，Meson 将相应 C 源文件编入扩展。该组织方式适合由单个 Python 模块专用的本地实现。需要同时服务 MATLAB、Python 的公共 C 库可采用 [Beam Profile](#beam-profile) 的结构。

### Optics Toolbox

Optics Toolbox 是本文设计的 MATLAB 工具箱模板，提供点扩散函数计算和 Fresnel 传播功能。交互式演示与批处理脚本通过同一个 `optics` 命名空间调用这些函数。

```text
optics-toolbox/
├── toolbox/
│   └── +optics/
│       ├── psf.m                # optics.psf
│       ├── +prop/
│       │   └── fresnel.m        # optics.prop.fresnel
│       └── private/
│           └── pupilGrid.m      # 供上一级目录的函数调用
├── examples/
│   └── comparePupils.mlx        # 交互式演示
└── tests/
    └── TestPsf.m                # 数值回归测试
```

**结构优势**：`+optics` 为通用名称 `psf` 提供命名空间，降低不同工具箱同名函数冲突的概率。演示文档与计算实现分离，批处理任务可直接调用函数。

**搜索路径**：把 `toolbox/` 加入 MATLAB 搜索路径。`+optics/` 和 `+prop/` 构成限定名称。`+optics/private/pupilGrid.m` 可供 `+optics/psf.m` 调用，子命名空间 `+prop` 中的函数不会自动获得同样的访问权限。两处均需使用的网格函数可放入 `+optics/+grid/` 并以限定名调用。

### Cookiecutter Data Science

Cookiecutter Data Science 是一个数据科学项目生成工具。它根据项目名称、模块名称等选项生成目录和初始文件，覆盖数据准备、探索性分析、建模与报告生成。

```text
project/
├── data/
│   ├── raw/                 # 原始观测
│   ├── external/            # 外部数据
│   ├── interim/             # 处理中间值
│   └── processed/           # 可供分析的数据
├── notebooks/               # 探索性分析
├── reports/figures/         # 报告插图
└── analysis/                # 模板中的模块名取 analysis
    ├── dataset.py           # 数据准备
    ├── features.py          # 特征计算
    ├── modeling/            # 模型训练与预测
    └── plots.py             # 可重复执行的绘图过程
```

**结构优势**：数据按处理阶段归档。处理方法变化后，可以确定哪些结果需要重算，并保留原始观测。Notebook 负责探索与展示，多份报告共用的处理代码可直接导入。

**光学实验映射**：相机原帧归入 `raw/`，厂商提供的响应曲线归入 `external/`，暗场扣除结果归入 `interim/`，标定后的辐照度矩阵归入 `processed/`。大型数据集可存入外部存储，仓库内保留数据清单、版本、校验值和获取方式。原始数据的备份独立于 Git。

### 环形孔径参数扫描

这个光学实验模板批量改变波长与中心遮拦比，计算每组参数对应的点扩散函数。绘图脚本从多次计算中选取结果，生成可追溯到具体参数的论文插图。

```text
diffraction/
├── experiments/annular/
│   ├── sweep.py             # 批量调度，复用同一计算入口
│   ├── sweep.toml           # 波长与遮拦比的取值集合
│   └── plot.py              # 汇总多个运行结果
├── runs/
│   └── run-0042/
│       ├── resolved.toml    # 此次计算最终采用的参数
│       ├── provenance.json  # 代码版本、环境、输入记录
│       ├── psf.h5           # 数值结果
│       └── run.log          # 运行日志
└── reports/
    └── fig-03.json          # 图号对应的运行编号和绘图选项
```

**结构优势**：每次运行具有独立目录。重复执行同一组参数时保留各次结果，汇总脚本可以只读取指定编号。论文插图可追溯至输入数据、代码版本和实际参数。

**复现记录**：`sweep.toml` 描述待扫描的集合，`resolved.toml` 记录单次实际取值，例如 `wavelength_nm = 532`、`obscuration_ratio = 0.2`。运行记录还应覆盖依赖版本、随机种子和输入数据版本。若代码含未提交修改，单个 Git 提交号不足以复现该次运行，应一并归档变更。



## 跨语言开发

### 相机标定

这个跨语言项目模板将相机采集与离线分析分开。MATLAB 控制相机并将原始帧写入 HDF5，Python 读取同一批数据，拟合光斑中心和宽度。

```text
camera-calibration/
├── matlab/acquire.m          # 控制相机，写入原始帧
├── python/fit.py             # 读取帧，拟合光斑
├── schema/frame-v1.md        # 数据集、轴顺序、类型和单位
├── tests/
│   ├── fixtures/frame.h5     # 非方形、非对称的参考帧
│   ├── checkFrame.m          # MATLAB 端核对像素
│   └── test_frame.py         # Python 端核对像素
└── data/raw/                 # 实际采集数据
```

**结构优势**：采集程序与拟合程序可在不同计算机和时间段运行。分析阶段只依赖存档数据与格式说明，适合离线处理及实验设备占用时间有限的场景。

**交换约定**：`frame-v1.md` 可规定 HDF5 数据集 `/frames` 由 h5py 读取时形状为 `(frame, y, x)`，像素类型为 `uint16`，左上角为原点，像元间距以 `pixel_pitch_um` 记录。MATLAB 端显式处理维度映射。测试核对帧数、尺寸和几个已知坐标的像素值。频繁调用的小函数适合使用进程内接口，以减少文件读写。

### NLopt

NLopt 是一个非线性优化库，提供局部与全局优化算法，并支持 C、Python、MATLAB 等语言。用于像差拟合时，实验程序提供误差函数，优化器搜索使模拟 PSF 接近实测结果的像差系数。

```text
src/
├── algs/neldermead/
│   ├── neldermead.h          # 算法内部声明
│   ├── nldrmd.c              # Nelder–Mead 实现
│   └── sbplx.c               # Subplex 实现
├── api/
│   ├── nlopt.h               # 公开的 C 接口
│   ├── optimize.c            # 根据算法编号调用具体实现
│   └── nlopt-in.hpp          # 生成 C++ 接口的模板
├── octave/
│   ├── CMakeLists.txt        # 包含 MATLAB MEX 构建规则
│   └── nlopt_optimize-mex.c  # MATLAB 调用入口
└── swig/
    ├── nlopt.i               # 生成语言接口的公共定义
    └── nlopt-python.i        # NumPy 数组和 Python 回调
```

**结构优势**：优化算法、统一调用接口和语言绑定分开维护。MATLAB 和 Python 可以各自定义目标函数，同时使用同一份 Nelder–Mead 搜索实现。

**调用路径**：`octave/CMakeLists.txt` 中的 `matlab_add_mex` 构建 MATLAB 入口。Python 接口由 SWIG 生成，经过 C++ 包装层调用 C API。两条路径在 `nlopt_optimize` 汇合，选中 `NLOPT_LN_NELDERMEAD` 后调用 `nldrmd_minimize`。拟合 PSF 时，图像误差函数属于实验代码，Python 回调和 NumPy 类型转换归入绑定层。

### ASTRA Toolbox

ASTRA Toolbox 是面向二维和三维断层成像的计算工具箱，提供前向投影、反投影和图像重建算法。MATLAB 和 Python 用户都可以调用其 C++ 与 CUDA 实现。

```text
astra-toolbox/
├── src/
│   └── ForwardProjectionAlgorithm.cpp  # CPU 前向投影流程
├── cuda/                               # GPU 计算代码
├── matlab/
│   ├── tools/astra_create_sino.m        # 生成投影数据
│   └── mex/astra_mex_algorithm_c.cpp    # 操作算法对象
└── python/astra/
    ├── creators.py                     # 提供 create_sino
    ├── algorithm.py                    # Python 调用接口
    └── algorithm_c.pyx                 # Cython 连接 C++
```

**结构优势**：各语言在顶层维护自己的用户接口、几何参数处理和对象管理。CPU、GPU 计算代码可独立开发。适合两端都具备完整工具箱功能的项目。

**调用路径**：二维 CPU 前向投影 `FP` 中，MATLAB 的 `astra_create_sino.m` 调用 `astra_mex_algorithm('iterate', alg_id)`，Python 的 `create_sino` 调用 `algorithm.run(alg_id)`。MEX 和 Cython 分别按编号找到算法对象，最终执行 C++ 对象的 `run`。GPU 投影走单独的算法路径。

### Beam Profile

Beam Profile 是本文设计的光强分析库模板。它用 C 实现二维光强矩阵的逐列求和，通过 MATLAB 的 MEX 接口和 Python 的 `ctypes` 输出同一条水平积分光强曲线。

```text
beam-profile/
├── CMakeLists.txt              # 构建 C 库
├── include/profile.h           # 数组尺寸、步长和输出约定
├── src/profile.c               # 逐列求和
├── python/
│   ├── pyproject.toml          # Python 包配置
│   └── src/beam/profile.py     # 用 ctypes 调用动态库
├── matlab/
│   ├── +beam/profile.m         # 用户调用 beam.profile(I)
│   └── mex/profile_mex.c       # 读取 MATLAB 数组并调用 C
├── tests/
│   ├── fixtures/ramp.csv       # 两端共用的非对称输入
│   ├── test_profile.py
│   └── testProfile.m
└── build/                      # 编译产物，交给 Git 忽略
```

**结构优势**：头文件集中定义数据类型、尺寸、步长与输出缓冲区。两端负责库加载、类型检查和内存管理，算法只在 `profile.c` 实现一次。共用测试数据可识别接口转换错误。

**路径约定**：MATLAB 搜索路径包含 `matlab/` 和编译出的 MEX 文件所在目录。Python 包通过 `ctypes` 加载对应平台的动态库。构建脚本负责将产物放到约定位置，测试应覆盖安装后的加载过程。

**一致性测试**：`ramp.csv` 的两行分别为 `1,2,3` 和 `4,5,6`。沿 $y$ 方向逐列求和，正确结果为 `[5, 7, 9]`。C 端按 `data[y * sy + x * sx]` 取值，步长以元素为单位。

| 输入与读取方式        | 内存顺序         | `(sy, sx)` | 逐列求和 |
| --------------------- | ---------------- | ---------- | -------- |
| NumPy 行连续          | 1, 2, 3, 4, 5, 6 | (3, 1)     | 5, 7, 9  |
| MATLAB 列连续         | 1, 4, 2, 5, 3, 6 | (1, 2)     | 5, 7, 9  |
| MATLAB 数据误按行读取 | 1, 4, 2, 5, 3, 6 | (3, 1)     | 6, 7, 8  |

三种结果的总和均为 21。仅检查总光强无法发现错误。NumPy 的 `strides` 以字节为单位，转换为元素步长时需除以 `itemsize`。



## 网站与前端

### Vite

Vite 是前端开发与构建工具，提供开发服务器和生产构建命令。官方的原生 TypeScript 模板实现了一个点击计数器，包含 HTML 页面、交互脚本、样式和图像资源。

```text
template-vanilla-ts/
├── index.html              # 页面入口，引用 src/main.ts
├── package.json            # 开发、构建和预览命令
├── tsconfig.json           # TypeScript 检查范围和编译选项
├── public/                 # 保留原文件名的静态资源
└── src/
    ├── main.ts             # 初始化页面，导入样式和功能
    ├── counter.ts          # 计数器交互
    ├── style.css           # 页面样式
    └── typescript.svg      # 通过模块导入的图像
```

**结构优势**：单页应用只有一个 HTML 入口。样式、脚本和图像的依赖关系可从 `main.ts` 追踪。适合单位换算器、光栅方程计算器等无需服务端的小工具。

**构建规则**：模板的 `build` 命令依次执行 `tsc` 与 `vite build`。`tsconfig.json` 设置 `noEmit`，由 TypeScript 负责检查、Vite 负责生成浏览器使用的脚本。计算逻辑增多时，可将纯函数放入 `src/grating.ts`，让 `main.ts` 只负责表单与结果显示。

### Astro

Astro 是用于构建内容型网站的 Web 框架。本站使用 Astro 把 Markdown 文章生成静态页面，并在构建时生成供浏览器查询的文章索引。下图节选自本站的搜索功能。

```text
blog_site/
├── src/
│   ├── pages/
│   │   ├── search.astro          # 搜索框、结果列表和交互
│   │   └── search-index.json.ts  # 构建时生成搜索索引
│   └── lib/
│       ├── blog.ts               # 读取文章，过滤草稿
│       └── search.mjs            # 文本归一化、分词和匹配
├── tests/search.test.mjs         # 直接测试匹配规则
└── dist/                         # Astro 生成的静态站点
    ├── search/index.html
    └── search-index.json
```

**结构优势**：路由、数据生成与浏览器查询相互分离。构建过程一次性提取文章元数据，搜索页仅在首次有效查询时请求 JSON。匹配规则可在 Node.js 中单独测试。

**文件归属**：本站 `src/pages/` 下的文件参与路由生成。`search-index.json.ts` 决定索引包含哪些字段，`search.mjs` 执行文本归一化与匹配，`search.astro` 控制页面交互。修改索引字段需重新构建，直接修改 `dist/search-index.json` 会在下次构建时被覆盖。

### Flask

Flask 是轻量级 Python Web 框架。官方教程中的 Flaskr 是一个带用户注册、登录、文章发布和编辑功能的博客应用，使用 SQLite 存储数据，使用 Jinja 模板生成 HTML。

```text
tutorial/
├── pyproject.toml            # Python 项目和测试配置
├── flaskr/
│   ├── __init__.py           # 应用工厂与蓝图注册
│   ├── auth.py               # 用户认证
│   ├── blog.py               # 文章操作
│   ├── db.py                 # 数据库连接与初始化
│   ├── schema.sql            # 表结构
│   ├── static/               # 浏览器可直接获取的资源
│   └── templates/
│       ├── base.html         # 公共页面骨架
│       ├── auth/             # 认证页面
│       └── blog/             # 文章页面
└── tests/
    ├── conftest.py           # 测试应用和数据准备
    ├── test_auth.py
    └── test_blog.py
```

**结构优势**：功能模块、模板子目录和测试使用相同的名称。认证问题集中在 `auth.py`、`templates/auth/` 与 `test_auth.py`。不同页面共用数据库连接管理逻辑和基础模板。

**运行边界**：`create_app` 注册 `auth` 和 `blog` 蓝图，测试可以注入独立配置。模板由服务端渲染，`static/` 的文件可被浏览器请求。数据库文件与私有配置应存放在公开目录之外。

### Vue

Vue 是用于构建用户界面的 JavaScript 框架。其核心仓库同时维护响应式系统、运行时和编译器等多个包，浏览器专用的 DOM 操作由 `runtime-dom` 提供。

```text
core/
├── pnpm-workspace.yaml        # 工作区成员
├── pnpm-lock.yaml             # 工作区依赖解析结果
├── package.json               # 仓库级开发命令
├── packages/
│   ├── reactivity/            # 响应式系统
│   ├── runtime-core/          # 平台无关的运行时
│   ├── runtime-dom/           # 浏览器 DOM 适配
│   │   ├── package.json       # 本包入口和依赖
│   │   ├── src/               # 本包源码
│   │   └── __tests__/         # 本包测试
│   └── shared/                # 跨包共享函数
└── packages-private/          # 内部工作区成员
```

**结构优势**：每个包拥有明确的导入入口、依赖清单与测试范围。改动共享算法时，依赖它的网站、插件和组件库可以在同一次提交中同步更新。

**拆包条件**：`runtime-dom` 的 `package.json` 通过 `workspace:*` 引用 `runtime-core` 等本地包。网站与浏览器扩展共用光强算法时，可按相同方式提取 `packages/analysis/`。仅在单个页面使用的函数保留为普通模块，可减少构建和发布配置。



## 浏览器与编辑器插件

### Focus Mode

Focus Mode 是 Chrome 官方扩展示例。用户在支持的开发文档页面点击扩展图标或按下快捷键，即可隐藏正文以外的页面元素，再次触发则恢复原样。

```text
tutorial.focus-mode/
├── manifest.json          # 注册点击动作、快捷键和权限
├── background.js          # 响应点击，插入或移除样式
├── focus-mode.css         # 页面专注模式的样式
└── images/                # 图标
```

**结构优势**：一项操作只涉及清单、事件处理和样式。浏览器可以直接加载该目录，无需打包器、弹窗或额外脚本入口。

**权限与执行位置**：示例使用 `activeTab` 和 `scripting`。点击扩展图标后，后台服务工作线程调用 `chrome.scripting.insertCSS` 或 `removeCSS`。页面显示规则集中在 CSS 文件，快捷键由清单声明。

### Dark Reader

Dark Reader 是为网页生成深色主题的浏览器扩展。用户在弹窗中调整亮度、对比度和站点设置，后台协调配置与消息，注入网页的脚本负责更新页面样式。

```text
darkreader/
├── src/
│   ├── manifest-chrome-mv3.json   # Chrome MV3 清单配置
│   ├── background/
│   │   ├── index.ts              # 后台入口
│   │   └── messenger.ts          # 消息处理
│   ├── inject/
│   │   ├── index.ts              # 注入网页的脚本入口
│   │   └── dynamic-theme/        # 动态主题处理
│   └── ui/popup/
│       ├── index.tsx             # 弹窗界面入口
│       ├── style.less            # 弹窗样式
│       └── components/           # 弹窗组件
└── tasks/
    ├── bundle-html.js            # 生成 HTML
    ├── bundle-js.js              # 打包脚本
    └── bundle-css.js             # 编译样式
```

**结构优势**：顶层按执行位置划分，后台消息处理、网页注入逻辑、弹窗界面可独立修改。弹窗的样式与组件同处一处，构建工具集中存放在 `tasks/`。

**源码与产物对应关系**

| 构建输入                            | 打包后的路径          |
| ----------------------------------- | --------------------- |
| `tasks/bundle-html.js` 中的页面定义 | `ui/popup/index.html` |
| `src/ui/popup/index.tsx`            | `ui/popup/index.js`   |
| `src/ui/popup/style.less`           | `ui/popup/style.css`  |
| `src/background/index.ts`           | `background/index.js` |

Chrome MV3 清单的 `default_popup` 指向生成后的 HTML。手写的 `tasks/*.js` 需要版本控制，打包器生成的 JavaScript 文件通常随发布包分发。

### 网页光强分析

这个浏览器扩展模板用于读取网页中的灰度图，沿竖直方向对像素值求和，在弹窗中绘制水平分布曲线。图像读取、数值计算和曲线绘制分别由三个模块完成。

```text
extension/
├── manifest.json                 # 声明弹窗、内容脚本和权限
├── package.json                  # 依赖和构建命令
├── icons/                        # 扩展图标
├── src/
│   ├── popup/
│   │   ├── index.html            # 按钮和绘图区域
│   │   ├── popup.css             # 弹窗样式
│   │   └── popup.ts              # 请求数据、绘制曲线
│   ├── content/
│   │   └── read_image.ts         # 从网页取得可读的像素
│   └── analysis/
│       └── intensity_profile.ts  # 输入像素，输出一维曲线
├── tests/
│   └── intensity_profile.test.ts
└── dist/                         # 打包后让浏览器加载的目录
```

**结构优势**：同一弹窗的 HTML、CSS、TypeScript 就近存放。内容脚本读取可访问的像素并调用纯计算函数，只向弹窗返回一维曲线。测试可以直接使用 [Beam Profile](#beam-profile) 的非对称矩阵，无需启动浏览器。

**打包约定**：清单、图标、HTML 和 CSS 复制到 `dist/`，TypeScript 入口分别打包为 `popup/popup.js` 和 `content/read_image.js`。清单相对扩展根目录引用 `popup/index.html`，弹窗 HTML 相对自身引用 `./popup.js`。跨域图像的像素读取受浏览器限制。经伪彩色或对数拉伸的截图只能直接用于显示值分析，定量光强需要原始数据或已知标定关系。

### Hello World

Hello World 是 VS Code 官方提供的最小命令扩展示例之一。用户从命令面板执行 `Hello World` 时，编辑器激活扩展，调用注册的处理函数并显示一条通知。

```text
helloworld-sample/
├── .vscode/               # 开发与调试配置
├── package.json           # 扩展清单、命令、入口与依赖
├── package-lock.json      # npm 依赖锁文件
├── tsconfig.json          # 指定源目录和输出目录
├── eslint.config.mjs      # 静态检查规则
└── src/
    └── extension.ts       # 激活扩展，注册命令
```

**结构优势**：命令名称和显示标题由清单声明，执行逻辑保留在 TypeScript 中。编辑器可以读取扩展元数据，编译器单独处理运行代码。

**入口核对**：`package.json` 中的 `contributes.commands` 与 `registerCommand` 使用相同的 `extension.helloWorld` 标识。`tsconfig.json` 将 `src/` 编译到 `out/`，清单的 `main` 指向 `./out/extension.js`。调整输出路径时需同步更新清单。



## 配置文件管理

### JSON

JSON 是一种以对象和数组组织数据的文本格式。本站的 npm 包清单、依赖锁文件、TypeScript 配置和搜索索引都使用 `.json` 扩展名，分别由开发者、包管理器或构建程序维护。

```text
blog_site/
├── package.json            # npm 脚本和依赖范围
├── package-lock.json       # npm 解析出的依赖树
├── tsconfig.json           # TypeScript 项目范围与路径映射
├── src/pages/
│   └── search-index.json.ts  # 索引生成器
└── dist/
    └── search-index.json   # 发布数据，构建生成
```

**结构优势**：按读取方和生成方式存放 JSON，工具能按默认规则发现配置。开发者可区分手写清单、工具维护的锁文件和每次构建重新生成的数据。

**存放规则**：本站以仓库根目录作为 npm 包根目录。多包项目的各包可分别拥有 `package.json`。TypeScript 可以通过 `tsc -p 路径` 指定配置。Chrome 扩展的 `manifest.json` 必须位于浏览器加载的扩展根目录。将这些文件统一移动到 `config/json/` 会影响默认查找。

**版本管理**：npm 应用通常同时提交 `package.json` 和 `package-lock.json`。通过 npm 命令更新依赖，在持续集成中使用 `npm ci` 验证锁文件与清单一致。本站的 `dist/search-index.json` 由构建重新生成，Git 跟踪其生成器。

**格式限制**：标准 JSON 要求属性名使用双引号，不支持注释或尾随逗号。部分工具接受带注释的 JSON 方言，其配置不能直接交给严格 JSON 解析器。

### TOML

TOML 使用键值对和表组织配置。Flask 官方教程中的 Flaskr 项目使用 `pyproject.toml` 同时声明 Python 包信息、构建后端、测试范围和代码覆盖率选项。

```text
tutorial/
├── pyproject.toml           # 项目元数据、构建、测试、覆盖率
├── README.rst               # 项目说明
├── flaskr/                  # 待安装的包
└── tests/                   # pytest 的测试路径
```

**结构优势**：同一 Python 项目的多个工具以独立表名共享根目录配置。依赖、构建后端与测试规则的变更可以随代码一并审查。

**Flask 教程中的配置节选**

```toml
[build-system]
requires = ["flit_core<4"]
build-backend = "flit_core.buildapi"

[tool.pytest.ini_options]
testpaths = ["tests"]
filterwarnings = ["error"]

[tool.coverage.run]
branch = true
source = ["flaskr", "tests"]
```

`[project]` 记录包名、版本和安装依赖，`[build-system]` 声明构建所需工具，`[tool.*]` 由对应工具读取。工具需明确支持 `pyproject.toml` 中的相应表。某次实验的波长或采样间隔可另存为 `experiments/annular/params.toml`，由实验入口显式加载，避免修改整个软件包的配置。

### YAML

YAML 通过缩进表示映射和序列的嵌套关系。本站用两份 YAML 文件分别定义 GitHub Actions 的部署流程和 Sveltia CMS 的文章编辑字段。

```text
blog_site/
├── .github/workflows/
│   └── deploy.yml          # GitHub Actions 构建和部署
├── public/admin/
│   └── config.yml          # 浏览器端内容管理系统的配置
├── package.json            # build、test 等命令
└── scripts/                # 可在本地执行的构建脚本
```

**结构优势**：相同格式的文件按运行环境分别存放。持续集成平台读取工作流，静态站点发布浏览器所需配置。复杂处理过程保留为本地可执行脚本，工作流只需要组织执行顺序。

**加载位置**：GitHub Actions 从仓库根目录的 `.github/workflows/` 读取 `.yml` 和 `.yaml`。本站 `public/admin/config.yml` 会发布为 `/admin/config.yml`，其中的字段可被访问者读取。令牌、密码和私钥应由运行环境提供。

**语法与校验**：YAML 适合步骤列表和嵌套映射。缩进使用空格，版本字符串如 `"3.10"`、带前导零的编号如 `"0012"` 应加引号。语法通过后仍需按工具规定校验字段和层级。

### XML

XML 通过嵌套元素和属性表示结构化数据。Spring Petclinic 是一个管理宠物、主人和就诊记录的 Spring 示例应用。它的 Maven 构建使用 `pom.xml` 声明项目依赖和构建插件。

```text
spring-petclinic/
├── pom.xml                         # Maven 项目模型、依赖与插件
├── .mvn/                           # 项目级 Maven 文件
├── mvnw                            # Unix 启动脚本
├── mvnw.cmd                        # Windows 启动脚本
└── src/main/resources/
    ├── application.properties      # 运行时默认值
    ├── application-mysql.properties
    ├── application-postgres.properties
    └── templates/                  # 服务端页面模板
```

**结构优势**：构建模型、应用运行参数与开发者个人设置各自独立。数据库环境可以切换，应用的依赖声明仍由同一份项目模型管理。

**路径约定**：Spring Petclinic 的 Maven 构建入口为根目录的 `pom.xml`。多模块 Maven 仓库常在父项目和子模块根目录分别放置 POM。用户级镜像、代理及仓库认证配置通常由 `~/.m2/settings.xml` 提供。个人凭据应排除在项目仓库之外。

**其他 XML 文件**：应用自行读取的 XML 可以按用途存放。例如相机厂商提供的配置可放入 `config/cameras/model-a.xml`，对应的结构定义放入 `schemas/camera.xsd`。导入时校验结构、版本和物理单位。XML 根元素及命名空间由具体工具或协议规定。

### Beam Lab

Beam Lab 是本文设计的多设备光学实验模板。相机型号、曝光时间和数据路径来自不同配置源，程序在启动采集前合并并校验这些参数，保存本次实验的实际取值。

```text
beam-lab/
├── config/
│   ├── defaults.toml            # 项目通用默认值
│   ├── instruments/
│   │   └── camera-a.toml       # 相机型号与标定参数
│   └── local.example.toml       # 机器相关路径的示例
├── experiments/annular/
│   └── params.toml              # 本次实验的变量
├── src/beam/config.py           # 加载、合并、校验与路径解析
├── tests/test_config.py         # 覆盖顺序及不合法输入
└── runs/run-0042/
    └── resolved.toml            # 已去除敏感字段的最终参数
```

**结构优势**：共享默认值、设备标定和实验变量分别维护。项目保留参数来源，各次运行保留最终取值，可在默认配置变更后复查旧结果。

**优先级示例**：下表是应用在 `config.py` 中实现的一种约定。JSON、TOML、YAML 和 XML 本身均不规定跨文件的覆盖顺序。

| 参数来源（优先级从低到高）         | 应用后的取值示例   |
| ---------------------------------- | ------------------ |
| `config/defaults.toml`             | `exposure_ms = 10` |
| `config/instruments/camera-a.toml` | `exposure_ms = 8`  |
| `experiments/annular/params.toml`  | `exposure_ms = 5`  |
| 环境变量 `BEAM_EXPOSURE_MS=4`      | `exposure_ms = 4`  |
| 命令行 `--exposure-ms 3`           | `exposure_ms = 3`  |

**合并规则**：仅显式指定的同名字段覆盖前值。嵌套表按字段合并，数组整体替换。序列号和标定版本等固定字段禁止由实验参数覆盖。机器专属的 `local.toml` 只接受设备地址和数据目录等本地字段。

**路径与校验**：相对路径以各自配置文件所在目录为基准，先解析路径，再合并字段。环境变量转换为目标类型后，统一拒绝未知字段、负曝光时间和超出设备上限的取值。最终参数与来源写入运行记录，凭据不参与导出。

### Git

Git 是分布式版本控制系统。这个项目模板用 Git 跟踪共享配置、字段约束与校验样本，将机器专属路径和本地环境变量留在各自的工作目录中。

```text
project/
├── .gitignore                 # 本地文件和构建产物的排除规则
├── .env.example               # 环境变量名及无敏感信息的示例
├── .env                       # 本地环境值，不提交
├── config/
│   ├── defaults.toml          # 共享配置，提交
│   ├── local.example.toml     # 本地配置模板，提交
│   └── local.toml             # 本机路径与覆盖值，不提交
├── schemas/
│   ├── instrument.schema.json # JSON 配置结构约束
│   └── camera.xsd             # XML 配置结构约束
└── tests/fixtures/
    └── invalid-unit.json      # 用于验证错误处理的测试输入
```

**结构优势**：仓库保留可运行的默认值、示例、结构定义和校验测试。路径与凭据通过本地配置或部署平台提供。新增机器可从示例建立本地环境，已有机器保留各自的覆盖值。

**项目根目录的 `.gitignore` 示例**

```gitignore
/.env
/.env.*
!/.env.example
/config/local.toml
/build/
/dist/
/scratch/
```

例外规则 `!/.env.example` 位于通配规则之后，用于保留模板。`.gitignore` 只影响未被跟踪的文件。已提交的凭据需要立即撤销或轮换，另行处理仓库历史中的副本。

**提交范围速查**

| 文件类别                         | 默认处理                                                   |
| -------------------------------- | ---------------------------------------------------------- |
| 工具入口、共享默认值、格式定义   | 随源码提交，变更时运行相应工具的校验                       |
| npm 应用的 `package-lock.json`   | 随依赖变更提交，由包管理器维护                             |
| 本地路径、设备地址、个人偏好     | 提交示例，忽略实际覆盖文件                                 |
| 密钥、令牌、密码                 | 使用凭据存储或部署平台的密钥功能，排除在前端产物和日志之外 |
| 可重建的构建产物                 | 由构建或发布流程生成                                       |
| 原始观测、标定记录、最终实验参数 | 按实验编号归档，仓库保留清单与版本引用                     |


