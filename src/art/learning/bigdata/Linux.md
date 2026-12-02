---
title: linux shell
category: 
    - 代码
    - 学习
icon: terminal
---

## 先确认当前环境

```bash
pwd                 # 当前目录
whoami              # 当前用户
uname -a            # 内核与系统架构信息
cat /etc/os-release # 常见 Linux 发行版信息
```

不同发行版的包管理器和默认 Shell 可能不同。本文命令以常见 Bash 和 GNU 工具为例；执行删除、覆盖、递归授权等操作前，先核对路径与参数。

## 文件与目录

```bash
ls -la
cd /path/to/dir
mkdir -p /path/to/newdir
cp source.txt backup.txt
mv old.txt new.txt
rm file.txt
```

`cp` 默认复制文件，递归复制目录需要 `cp -r`。`mv` 既可重命名，也可跨文件系统移动数据。`rm` 不会进入回收站，执行前可用 `ls` 再确认目标文件；批量删除时尤其要检查通配符。

## 查看与搜索文本

```bash
less large.log
head -n 20 large.log
tail -n 50 large.log
tail -f app.log
```

实时跟踪日志时可按 `Ctrl+C` 退出。搜索文本可使用 `grep`：

```bash
grep -n "ERROR" app.log       # 显示行号
grep -R "timeout" ./config    # 递归搜索目录
```

正则表达式中的 `.`、`*`、`[` 等具有特殊含义；只想匹配原文时应使用 `grep -F`。

## 管道、重定向与退出码

```bash
ps -ef | grep java
printf '%s\n' "hello" > output.txt
printf '%s\n' "world" >> output.txt
```

`|` 把前一个命令的标准输出交给后一个命令；`>` 覆盖文件，`>>` 追加内容。多个命令可用 `&&` 连接，只有前一个命令退出码为 0 时才执行下一个：

```bash
mkdir -p ./logs && cp app.log ./logs/
```

`;` 只表示依次执行，不检查前一条是否失败，不能替代 `&&`。

## 权限与用户

```bash
ls -l script.sh
chmod u+x script.sh
id
sudo -l
```

`ls -l` 输出的权限依次对应文件所有者、所属组和其他用户。`chmod u+x` 只给所有者增加执行权限。`sudo` 命令通常需要管理员授权，不应在不了解脚本内容时直接通过 `sudo` 运行来历不明的命令。

## 进程与网络排查

```bash
ps -ef | grep node
kill PID
ss -lntp
curl -I https://example.com
```

`kill` 默认发送 `SIGTERM`，应优先让程序有机会清理资源；不要轻易对进程使用 `kill -9`。`ss -lntp` 可查看监听中的 TCP 端口及进程信息，部分系统需要更高权限才能看到其他用户的进程。

## 压缩与归档

```bash
tar -czf archive.tar.gz ./logs
tar -xzf archive.tar.gz -C ./restore
```

先确保解压目标目录存在。处理不可信来源的压缩包时，应检查成员路径，避免绝对路径或 `../` 导致的目录穿越。

## 脚本基础

```bash
#!/usr/bin/env bash
set -euo pipefail

name="${1:-world}"
printf 'Hello, %s\n' "$name"
```

保存为 `hello.sh` 后，可用 `bash hello.sh` 运行，或先赋予执行权限再运行 `./hello.sh`。`set -u` 会在使用未定义变量时退出，`set -o pipefail` 能避免管道掩盖前一条命令的失败。始终用双引号包住可能包含空格的变量。
