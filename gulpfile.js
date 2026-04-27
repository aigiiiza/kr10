'use strict';
const {src, dest, watch, series} = require('gulp');
const less = require('gulp-less');
const concatCss = require('gulp-concat-css');
const browserSync = require('browser-sync').create();

function compileLess() {
    return src([
        './styles/style.less'
    ], { allowEmpty: true })
        .pipe(less())
        .pipe(concatCss('style.css'))
        .pipe(dest('./dist'))
        .pipe(browserSync.stream());
}

function watchFiles() {
    watch('./styles/style.less', series(compileLess));
}

function serve() {
    browserSync.init({
        server: "./"
    });

    watch('./styles/style.less', compileLess);
    watch("./*.html").on('change', browserSync.reload);
}

exports.default = series(compileLess, serve);