---
title: C语言的一些知识点
icon: code
category:
  - 代码
  - 实用文档
tag:
  - c
  - c++
---

## 关于指针

指针变量保存的是地址，而不是所指向对象本身。声明 `int *p` 表示 `p` 是“指向 int 的指针”；`&value` 取出 `value` 的地址，`*p` 解引用指针以访问对象。

```c
#include <stdio.h>

int main(void) {
    int value = 10;
    int *p = &value;

    printf("%d\n", value); // 10
    printf("%d\n", *p);    // 10
    *p = 20;               // 通过指针修改 value
    printf("%d\n", value); // 20
    return 0;
}
```

指针未初始化时不能直接解引用。暂时没有可用地址可写 `NULL`，使用前先检查：

```c
#include <stddef.h>

int *p = NULL;
if (p != NULL) {
    /* 只有在 p 有效时才解引用 */
}
```

数组名在多数表达式中会转换为指向首元素的指针，但数组本身不是指针，不能用赋值方式改变它指向的位置。`const char *text` 表示指向的字符不可通过该指针修改；`char *const text` 表示指针本身不可改变，两者含义不同。

## typedef 的使用

`typedef` 为已有类型创建别名，不会创建新类型。它可以简化结构体、函数指针或指针类型的声明。

```c
typedef int Score;
typedef int *IntPointer;

Score score = 100;
IntPointer ptr = &score;
```

上面的 `Score score` 与 `int score` 等价，`IntPointer` 与 `int *` 等价。需要注意指针别名与常量修饰符的组合：

```c
typedef int *IntPointer;
const IntPointer p = NULL; // 指向 int 的常量指针，等价于 int *const p
```

这并不等价于“指向 const int 的指针”。若需要后者，应写成 `typedef const int *ConstIntPointer;`。复杂声明容易误读时，建议拆成多行或先用 `typedef` 命名，再写变量。

## 小结

- `*` 在声明中用于构造指针类型，在表达式中用于解引用。
- `&` 在声明中用于引用类型，在表达式中用于取地址。
- `typedef` 只是别名；判断类型时要结合 `const` 与 `*` 的绑定位置逐项分析。