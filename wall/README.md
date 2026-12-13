# 虚拟校园墙（静态版）

从 campus-wall 工作树 `feat/arg-fictional-20261213` 改写而来：保留微信原生观感、匿名发帖开关、新手导览三屏、触控≥44px、滑动/点击区分；校名与文案全部改为星槿中学虚构设定，去掉真实校景照片引用（改用约定生成图占位）。

三条日常帖藏有入口暗号（017 / 02:14+1974 / 404），外观与普通帖一致，无特殊标记。

- index.html 广场（搜索/热门/最新/展开）
- discover.html 发现
- detail.html 详情（赞/收藏/评论/打码）
- publish.html 发布（匿名开关/内容安全提示）
- mine.html / myposts.html 我的
- guide.html 新手导览（首访自动进入）

数据层 api.js 用 localStorage 持久化，零后端依赖；答案明文不写 anywhere。
