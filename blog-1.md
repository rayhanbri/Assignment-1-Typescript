# Why `any` is dangerous and `unknown` is safer in TypeScript

I am learning TypeScript and I learned that `any` is called a type safety hole.  
Because when we use `any`, TypeScript stop checking types. So we can do anything and TypeScript will not show error.

Example:

```ts
let value: any = "hello";

value.toUpperCase();
value.xyz();
```

Here `xyz()` does not exist but TypeScript still allows it.  
This can make runtime error later. That is why `any` is dangerous.

On the other hand, `unknown` is safer.  
Because TypeScript forces us to check the type before using it.

Example:

```ts
let value: unknown = "hello";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}
```

Here first we check if value is string. Then TypeScript allows string methods.

This checking process is called **type narrowing**.  
It means making a general type into a specific type.

I think `unknown` is better than `any` because it helps reduce mistakes and makes code safer.
