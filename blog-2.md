# Pick and Omit utility types in TypeScript

I recently learned about `Pick` and `Omit` in TypeScript.  
These utility types help us create smaller versions of a big interface without writing everything again.

This helps keep code DRY (Don't Repeat Yourself).

Suppose we have a main interface:

```ts
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}
```

Now maybe for showing user profile we do not need password.

Using `Pick`:

```ts
type UserProfile = Pick<User, "name" | "email">;
```

This creates a new type with only name and email.

Using `Omit`:

```ts
type SafeUser = Omit<User, "password">;
```

This creates a type without password.

I think this is useful because we do not need to write same properties again and again.  
If we change the main interface later, the other types also update automatically.

So `Pick` and `Omit` help reduce duplicate code and make project cleaner and easier to manage.