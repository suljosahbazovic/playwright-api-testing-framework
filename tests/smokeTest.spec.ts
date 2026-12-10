import { test } from '../utils/fixtures';
import { expect } from '../utils/custom-exptect';

test('Create and Delete Article', async ({ api }) => {
    const createArticleResponse = await api
        .path('/articles')
        .body({ "article": { "title": `Hello World ${new Date().toISOString()}`, "description": "Hello World 2", "body": "HELLO1 dasdasd", "tagList": [] } })
        .postRequest(201)
    await expect(createArticleResponse).shouldMatchSchema('articles', 'POST_articles')
    //expect(createArticleResponse.article.title).shouldEqual('Hello World')
    const slugId = createArticleResponse.article.slug

    const articlesResponse = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .getRequest(200)
    await expect(articlesResponse).shouldMatchSchema('articles', 'GET_articles')
    //expect(articlesResponse.articles[0].title).shouldEqual('Hello World')

    // await api
    //     .path(`/articles/${slugId}`)
    //     .deleteRequest(204)

    // const articlesResponseTwo = await api
    //     .path('/articles')
    //     .params({ limit: 10, offset: 0 })
    //     .getRequest(200)
    // await expect(articlesResponseTwo).shouldMatchSchema('articles', 'GET_articles')
    // expect(articlesResponseTwo.articles[0].title).not.shouldEqual('Hello World')
})

test('Create and Delete Article improved', async ({ api }) => {
    const articleTitle = `Hello World ${new Date().toISOString()}`;

    // 1. Create article
    const createArticleResponse = await api
        .path('/articles')
        .body({
            article: {
                title: articleTitle,
                description: 'Hello World',
                body: 'HELLO',
                tagList: []
            }
        })
        .postRequest(201);

    await expect(createArticleResponse)
        .shouldMatchSchema('articles', 'POST_articles');

    expect(createArticleResponse.article.title)
        .shouldEqual(articleTitle);

    const slugId = createArticleResponse.article.slug;

    // 2. Verify article exists
    const articlesResponse = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .getRequest(200);

    await expect(articlesResponse)
        .shouldMatchSchema('articles', 'GET_articles');

    expect(
        articlesResponse.articles.some(
            article => article.slug === slugId
        )
    ).toBeTruthy();

    // 3. Delete article
    // await api
    //     .path(`/articles/${slugId}`)
    //     .deleteRequest(204);

    // // 4. Verify article was deleted
    // const articlesResponseTwo = await api
    //     .path('/articles')
    //     .params({ limit: 10, offset: 0 })
    //     .getRequest(200);

    // await expect(articlesResponseTwo)
    //     .shouldMatchSchema('articles', 'GET_articles');

    // expect(
    //     articlesResponseTwo.articles.some(
    //         article => article.slug === slugId
    //     )
    // ).toBeFalsy();
});

test('Get Test Tags', async ({ request }) => {
    const tagsResponse = await request.get('https://conduit-api.bondaracademy.com/api/tags');
    const responseBody = await tagsResponse.json();
    
    expect(tagsResponse.status()).toEqual(200);
    expect(responseBody.tags[0]).toEqual('Test');
    expect(responseBody.tags.length).toBeLessThanOrEqual(10);
    //console.log(responseBody);
})

test('Get All Articles', async ({ request }) => {
    const articlesResponse = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0');
    const articlesResponseBody = await articlesResponse.json();
    
    expect(articlesResponse.status()).toEqual(200);
    expect(articlesResponseBody.articles.length).toBeLessThanOrEqual(10);
    expect(articlesResponseBody.articlesCount).toEqual(10);
    //console.log(articlesResponseBody);
})