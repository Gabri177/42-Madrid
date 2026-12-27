# 42 Madrid

My projects at 42 Madrid, from building a C library to writing an HTTP server and working on a multiplayer game. The collection includes team projects, early prototypes and exercises.

<p align="center">
  <a href="./network/WebServ/"><img src="./docs/webserv.svg" width="50%" alt="WebServ · C++ HTTP server" /></a><a href="./graphics/Cub3D/"><img src="./docs/cub3d.svg" width="50%" alt="Cub3D · C raycaster" /></a>
</p>

## Start with the code

- Follow an HTTP request through the [event loop](network/WebServ/src/Server.cpp#L59), [parser](network/WebServ/src/HttpRequest.cpp#L22) and [response handler](network/WebServ/src/HttpResponse.cpp#L194).
- See how [Cub3D casts rays](graphics/Cub3D/srcs/mandatory/cub_graph_ray.c) to turn a flat map into a first-person view.
- Compare the [Pong prototype](web/PingPong/pong.js) with the [team game](web/transcendence/frontend/game/).

## Project map

| Area | Projects |
| --- | --- |
| Piscine | [Piscina references](piscine/Piscina/) · [42rush02 and BSQ](piscine/42rush02/) |
| C | [Libft](c/Libft/) · [Ft_printf](c/Ft_printf/) · [GetNextLine](c/GetNextLine/) · [PushSwap](c/PushSwap/) |
| Unix | [MiniTalk](unix/MiniTalk/) · [Philosopher](unix/Philosopher/) · [Minishell](unix/Minishell/) · [Early shell prototype](unix/Minishell-early/) |
| Graphics | [so_long](graphics/so_long/) · [Cub3D](graphics/Cub3D/) |
| C++ | [00](cpp/cpp00/) · [01](cpp/cpp01/) · [02](cpp/cpp02/) · [03](cpp/cpp03/) · [04](cpp/cpp04/) · [05](cpp/cpp05/) · [06](cpp/cpp06/) · [07](cpp/cpp07/) · [08](cpp/cpp08/) · [09](cpp/cpp09/) |
| Networking and containers | [Netpractice](network/Netpractice/) · [Inception](network/Inception/) · [WebServ](network/WebServ/) |
| Web | [PingPong](web/PingPong/) · [transcendence](web/transcendence/) |
| Java | [Avaj-Launcher](java/Avaj-Launcher/) |

## Build two examples

With Make and a C/C++ toolchain installed, run these commands from the repository root.

```sh
make -C c/Libft
make -C cpp/cpp00/ex00
./cpp/cpp00/ex00/megaphone "hello madrid"
```

Each project has its own build instructions or Makefile. The graphics projects use MiniLibX. For the Pong prototype, run npm ci inside web/PingPong and serve that folder as the web root. For the two container projects, fill in a local .env next to the corresponding [Inception template](network/Inception/srcs/.env.example) or [transcendence template](web/transcendence/.env.example) before starting Docker. For 42 OAuth, replace REPLACE_LOCALLY in [the login screen](web/transcendence/frontend/components/login.js#L14) with the public client ID. Keep the client secret on the server.

## History

The original default branches are merged here under project directories. Git history retains the authors of individual and team contributions. The [archive tags](https://github.com/Gabri177/42-Madrid/tags) preserve additional branch tips, pull request heads and the team release. Paths changed during import, so the commit IDs changed too.

The import omits local credentials, editor state, installed dependencies and prebuilt programs. [Piscina](piscine/Piscina/) lists the original Git references because the source repository did not include the exercise files.
