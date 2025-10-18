Project: MUSIC MINI APP

Website nghe nhạc đơn giản bằng React

Link GitHub:
- `https://github.com/<your-username>/<your-repo>`

Mô tả dự án:
Trang web giúp người dùng nghe nhạc và duyệt danh sách bài hát. Nội dung chính gồm thanh điều hướng (`Header`), khu vực phát nhạc có lời bài hát (`PlaySound`), lưới bài hát đọc từ JSON (`SongList`/`Song`) và `Footer`.

Công nghệ sử dụng:
- ReactJS, React Router, React-Bootstrap, CSS
- Dữ liệu JSON cục bộ và tài nguyên tĩnh từ thư mục `public`

Quy mô nhóm: 1 thành viên (bài thực hành cá nhân)

Nhiệm vụ chính:
- Thiết kế giao diện theo wireframe: `Header`, khu vực phát nhạc, danh sách bài hát, `Footer`.
- Xây dựng `PlaySound` phát file `public/mp3/song.mp3`, hiển thị tiêu đề và một đoạn lyrics.
- Xây dựng `SongList` đọc dữ liệu từ `src/data/songs.json`, hiển thị dạng lưới thẻ (`Song`) kèm ảnh, tên và số sao.
- Cấu hình điều hướng với `react-router-dom` qua `Header` (About Us, Music, Albums) và bọc `Router` trong `App` để mở rộng về sau.
- Tối ưu responsive với lưới Bootstrap, căn chỉnh màu sắc/ khoảng cách, sẵn sàng tích hợp API sau này.

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
